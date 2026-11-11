import { CompressionSettings } from '../types';
import { compressImageItem } from './compressToTarget';

export interface WorkerCompressPayload {
  id: string;
  blob: Blob;
  name: string;
  originalSize: number;
  originalFormat: string;
  exifOrientation: number;
  settings: CompressionSettings;
}

self.onmessage = async (event: MessageEvent<WorkerCompressPayload>) => {
  const { id, blob, name, originalSize, originalFormat, exifOrientation, settings } = event.data;

  try {
    const result = await compressImageItem(
      { file: blob, name, originalSize, originalFormat, exifOrientation },
      settings,
      (progress, message) => {
        self.postMessage({ type: 'PROGRESS', payload: { id, progress, message } });
      }
    );
    self.postMessage({ type: 'SUCCESS', payload: { id, result } });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Kesalahan saat kompresi.';
    self.postMessage({ type: 'ERROR', payload: { id, error: message } });
  }
};
