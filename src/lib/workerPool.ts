import { CompressionSettings, ImageItem } from '../types';
import { compressImageItem, CompressionExecutionResult } from './compressToTarget';

export interface ProcessCallbacks {
  onItemProgress: (id: string, progress: number, message: string) => void;
  onItemCompleted: (id: string, result: CompressionExecutionResult) => void;
  onItemFailed: (id: string, error: string) => void;
  onOverallProgress: (completedCount: number, totalCount: number) => void;
}

export class BatchCompressionManager {
  private isCancelled = false;
  private concurrency: number;
  private activeWorkers: Worker[] = [];

  constructor() {
    const cores = typeof navigator !== 'undefined' && navigator.hardwareConcurrency
      ? navigator.hardwareConcurrency
      : 4;
    // Keep concurrency between 2 and 4 to maintain UI responsiveness
    this.concurrency = Math.min(Math.max(cores - 1, 2), 4);
  }

  public cancel(): void {
    this.isCancelled = true;
    for (const w of this.activeWorkers) {
      try {
        w.terminate();
      } catch {
        // ignore
      }
    }
    this.activeWorkers = [];
  }

  public async runBatch(
    items: ImageItem[],
    settings: CompressionSettings,
    callbacks: ProcessCallbacks
  ): Promise<void> {
    this.isCancelled = false;
    const queue = [...items];
    const total = items.length;
    let completedCount = 0;

    // Concurrency runner using Web Worker if available, with automatic fallback
    const processItem = async (item: ImageItem): Promise<void> => {
      if (this.isCancelled) return;

      callbacks.onItemProgress(item.id, 5, 'Mengantre...');

      // Try worker path first
      let usedWorker = false;
      if (typeof Worker !== 'undefined' && typeof OffscreenCanvas !== 'undefined') {
        try {
          const result = await this.processWithWorker(item, settings, callbacks.onItemProgress);
          if (this.isCancelled) return;
          callbacks.onItemCompleted(item.id, result);
          usedWorker = true;
        } catch {
          // If worker fails (e.g. CSP or OffscreenCanvas canvas limitation in worker), fall back to main thread
          usedWorker = false;
        }
      }

      if (!usedWorker && !this.isCancelled) {
        try {
          const result = await compressImageItem(item, settings, (p, msg) => {
            callbacks.onItemProgress(item.id, p, msg);
          });
          if (this.isCancelled) return;
          callbacks.onItemCompleted(item.id, result);
        } catch (err: unknown) {
          if (this.isCancelled) return;
          const msg = err instanceof Error ? err.message : 'Gagal mengompres gambar';
          callbacks.onItemFailed(item.id, msg);
        }
      }

      completedCount++;
      callbacks.onOverallProgress(completedCount, total);
    };

    // Parallel worker pool with concurrency limit
    const runningWorkers: Promise<void>[] = [];
    let currentIndex = 0;

    const workerLoop = async () => {
      while (currentIndex < queue.length && !this.isCancelled) {
        const item = queue[currentIndex++];
        await processItem(item);
      }
    };

    const workerCount = Math.min(this.concurrency, queue.length);
    for (let i = 0; i < workerCount; i++) {
      runningWorkers.push(workerLoop());
    }

    await Promise.all(runningWorkers);
  }

  private processWithWorker(
    item: ImageItem,
    settings: CompressionSettings,
    onProgress: (id: string, progress: number, message: string) => void
  ): Promise<CompressionExecutionResult> {
    return new Promise((resolve, reject) => {
      if (this.isCancelled) {
        return reject(new Error('Dibatalkan'));
      }

      let worker: Worker;
      try {
        worker = new Worker(new URL('./compressionWorker.ts', import.meta.url), {
          type: 'module',
        });
        this.activeWorkers.push(worker);
      } catch (e) {
        return reject(e);
      }

      const cleanup = () => {
        const idx = this.activeWorkers.indexOf(worker);
        if (idx !== -1) this.activeWorkers.splice(idx, 1);
        try {
          worker.terminate();
        } catch {
          // ignore
        }
      };

      worker.onmessage = (e: MessageEvent) => {
        const { type, payload } = e.data;
        if (payload.id !== item.id) return;

        if (type === 'PROGRESS') {
          onProgress(item.id, payload.progress, payload.message);
        } else if (type === 'SUCCESS') {
          cleanup();
          resolve(payload.result as CompressionExecutionResult);
        } else if (type === 'ERROR') {
          cleanup();
          reject(new Error(payload.error || 'Kesalahan worker'));
        }
      };

      worker.onerror = (err) => {
        cleanup();
        reject(err);
      };

      worker.postMessage({
        id: item.id,
        blob: item.file,
        name: item.name,
        originalSize: item.originalSize,
        originalFormat: item.originalFormat,
        exifOrientation: item.exifOrientation,
        settings,
      });
    });
  }
}
