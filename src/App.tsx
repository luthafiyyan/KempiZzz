import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { Header } from './components/Header';
import { Dropzone } from './components/Dropzone';
import { SettingsPanel } from './components/SettingsPanel';
import { FileList } from './components/FileList';
import { ResultSummary } from './components/ResultSummary';
import { BeforeAfterViewer } from './components/BeforeAfterViewer';
import { Toast, ToastMessage } from './components/Toast';
import { Logo } from './components/Logo';
import {
  CompressionSettings,
  CompressionSummary,
  ImageItem,
} from './types';
import { FullPageDropOverlay } from './components/FullPageDropOverlay';
import {
  processFileToImageItem,
  validateBatchLimits,
  extractFilesFromDataTransfer,
} from './lib/fileLoader';
import { BatchCompressionManager } from './lib/workerPool';
import { createBatchZip, triggerFileDownload } from './lib/zipBuilder';
import { calculateSavedPercentage } from './lib/formatBytes';

export default function App() {
  // Theme state: Default adalah Light Mode (hanya aktif jika tersimpan 'dark')
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('kempizzz-theme');
        return saved === 'dark';
      } catch {
        return false;
      }
    }
    return false;
  });

  const handleToggleDarkMode = useCallback(() => {
    setDarkMode((prev) => {
      const next = !prev;
      if (typeof document !== 'undefined') {
        document.documentElement.classList.toggle('dark', next);
      }
      try {
        localStorage.setItem('kempizzz-theme', next ? 'dark' : 'light');
      } catch {}
      return next;
    });
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', darkMode);
    }
    try {
      localStorage.setItem('kempizzz-theme', darkMode ? 'dark' : 'light');
    } catch {}
  }, [darkMode]);

  // Settings state
  const [settings, setSettings] = useState<CompressionSettings>({
    mode: 'target',
    targetSizeValue: 200,
    targetSizeUnit: 'KB',
    manualQuality: 0.75,
    enableResize: false,
    maxWidth: 1920,
    outputFormat: 'original',
    preserveExif: false,
    filenamePattern: '{name}_kempiZzz',
  });

  // Images state
  const [items, setItems] = useState<ImageItem[]>([]);
  const [isLoadingFiles, setIsLoadingFiles] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isZipping, setIsZipping] = useState(false);
  const [zipProgress, setZipProgress] = useState(0);
  const [overallProgress, setOverallProgress] = useState(0);

  // Modal & Toast states
  const [previewItem, setPreviewItem] = useState<ImageItem | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const compressionManagerRef = useRef<BatchCompressionManager | null>(null);

  const addToast = useCallback((type: ToastMessage['type'], text: string) => {
    const id = `${Date.now()}_${Math.random()}`;
    setToasts((prev) => [...prev.slice(-3), { id, type, text }]);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Cleanup object URLs on unmount
  useEffect(() => {
    return () => {
      items.forEach((item) => {
        if (item.originalUrl) URL.revokeObjectURL(item.originalUrl);
        if (item.resultUrl) URL.revokeObjectURL(item.resultUrl);
      });
    };
  }, []);

  // Check if queue has PNG files
  const hasPngFiles = useMemo(() => {
    return items.some(
      (it) => it.originalFormat === 'image/png' || it.name.toLowerCase().endsWith('.png')
    );
  }, [items]);

  const [isWindowDragging, setIsWindowDragging] = useState(false);
  const dragCounterRef = useRef(0);
  const itemsRef = useRef(items);
  itemsRef.current = items;
  const isProcessingRef = useRef(isProcessing);
  isProcessingRef.current = isProcessing;

  // Handle incoming files
  const handleFilesSelected = useCallback(
    async (newFiles: File[]) => {
      if (newFiles.length === 0) return;

      // Validate limits: max 200 files, max 500 MB
      const { validFiles, rejectedReason } = validateBatchLimits(newFiles, itemsRef.current);

      if (rejectedReason) {
        addToast('warning', rejectedReason);
      }

      if (validFiles.length === 0) return;

      setIsLoadingFiles(true);
      try {
        const newItems: ImageItem[] = [];
        for (const file of validFiles) {
          try {
            const item = await processFileToImageItem(file);
            newItems.push(item);
          } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : `Gagal memuat ${file.name}`;
            addToast('error', msg);
          }
        }

        if (newItems.length > 0) {
          setItems((prev) => [...prev, ...newItems]);
          addToast('success', `${newItems.length} gambar berhasil ditambahkan ke antrean.`);
        }
      } finally {
        setIsLoadingFiles(false);
      }
    },
    [addToast]
  );

  // Full-window drag and drop listeners with folder extraction and anti-flicker counter
  useEffect(() => {
    const hasFiles = (e: DragEvent): boolean => {
      if (!e.dataTransfer) return false;
      const types = e.dataTransfer.types;
      if (!types) return false;
      return Array.from(types).includes('Files');
    };

    const handleWindowDragOver = (e: DragEvent) => {
      e.preventDefault();
      if (hasFiles(e) && e.dataTransfer) {
        e.dataTransfer.dropEffect = 'copy';
      }
    };

    const handleWindowDragEnter = (e: DragEvent) => {
      e.preventDefault();
      if (!hasFiles(e)) return;
      dragCounterRef.current++;
      if (!isProcessingRef.current && dragCounterRef.current === 1) {
        setIsWindowDragging(true);
      }
    };

    const handleWindowDragLeave = (e: DragEvent) => {
      e.preventDefault();
      if (!hasFiles(e)) return;
      dragCounterRef.current--;
      if (dragCounterRef.current <= 0) {
        dragCounterRef.current = 0;
        setIsWindowDragging(false);
      }
    };

    const handleWindowDrop = async (e: DragEvent) => {
      e.preventDefault();
      dragCounterRef.current = 0;
      setIsWindowDragging(false);

      if (!hasFiles(e)) return;

      if (isProcessingRef.current) {
        addToast('warning', 'Tunggu hingga proses kompresi selesai sebelum menambahkan gambar baru.');
        return;
      }

      if (!e.dataTransfer) return;

      try {
        setIsLoadingFiles(true);
        const { imageFiles, skippedCount } = await extractFilesFromDataTransfer(e.dataTransfer);

        if (skippedCount > 0) {
          addToast('info', `${skippedCount} file dilewati karena bukan gambar.`);
        }

        if (imageFiles.length > 0) {
          await handleFilesSelected(imageFiles);
        } else if (skippedCount === 0) {
          addToast('warning', 'Tidak ada gambar yang ditemukan.');
        }
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : 'Gagal membaca file yang dilepas.';
        addToast('error', msg);
      } finally {
        setIsLoadingFiles(false);
      }
    };

    window.addEventListener('dragover', handleWindowDragOver);
    window.addEventListener('dragenter', handleWindowDragEnter);
    window.addEventListener('dragleave', handleWindowDragLeave);
    window.addEventListener('drop', handleWindowDrop);

    return () => {
      window.removeEventListener('dragover', handleWindowDragOver);
      window.removeEventListener('dragenter', handleWindowDragEnter);
      window.removeEventListener('dragleave', handleWindowDragLeave);
      window.removeEventListener('drop', handleWindowDrop);
    };
  }, [addToast, handleFilesSelected]);

  // Remove individual item with memory cleanup
  const handleRemoveItem = useCallback((id: string) => {
    setItems((prev) => {
      const target = prev.find((it) => it.id === id);
      if (target) {
        if (target.originalUrl) URL.revokeObjectURL(target.originalUrl);
        if (target.resultUrl) URL.revokeObjectURL(target.resultUrl);
      }
      return prev.filter((it) => it.id !== id);
    });
    setPreviewItem((prev) => (prev?.id === id ? null : prev));
  }, []);

  // Clear all items with memory cleanup
  const handleClearAll = useCallback(() => {
    items.forEach((it) => {
      if (it.originalUrl) URL.revokeObjectURL(it.originalUrl);
      if (it.resultUrl) URL.revokeObjectURL(it.resultUrl);
    });
    setItems([]);
    setPreviewItem(null);
    setOverallProgress(0);
    addToast('info', 'Antrean berhasil dikosongkan.');
  }, [items, addToast]);

  // Start batch compression
  const handleStartCompress = async () => {
    if (items.length === 0 || isProcessing) return;

    setIsProcessing(true);
    setOverallProgress(0);

    // Reset status for any pending/previous items
    setItems((prev) =>
      prev.map((it) => ({
        ...it,
        status: 'idle',
        progress: 0,
        statusMessage: undefined,
      }))
    );

    const manager = new BatchCompressionManager();
    compressionManagerRef.current = manager;

    try {
      await manager.runBatch(items, settings, {
        onItemProgress: (id, progress, message) => {
          setItems((prev) =>
            prev.map((it) =>
              it.id === id ? { ...it, status: 'processing', progress, statusMessage: message } : it
            )
          );
        },
        onItemCompleted: (id, result) => {
          setItems((prev) =>
            prev.map((it) => {
              if (it.id !== id) return it;
              if (it.resultUrl) URL.revokeObjectURL(it.resultUrl);
              const resultUrl = URL.createObjectURL(result.blob);

              return {
                ...it,
                status: result.status,
                progress: 100,
                statusMessage: result.statusMessage,
                resultBlob: result.blob,
                resultUrl,
                resultSize: result.size,
                resultWidth: result.width,
                resultHeight: result.height,
                resultFormat: result.format,
                outputFileName: result.outputFileName,
                savedPercentage: result.savedPercentage,
              };
            })
          );
        },
        onItemFailed: (id, error) => {
          setItems((prev) =>
            prev.map((it) =>
              it.id === id
                ? { ...it, status: 'error', progress: 0, statusMessage: error, error }
                : it
            )
          );
        },
        onOverallProgress: (completedCount, totalCount) => {
          const pct = Math.round((completedCount / totalCount) * 100);
          setOverallProgress(pct);
        },
      });

      addToast('success', 'Semua proses kompresi selesai!');
    } catch {
      addToast('info', 'Proses kompresi dihentikan.');
    } finally {
      setIsProcessing(false);
      compressionManagerRef.current = null;
    }
  };

  // Cancel compression
  const handleCancelCompress = () => {
    if (compressionManagerRef.current) {
      compressionManagerRef.current.cancel();
      setIsProcessing(false);
      addToast('info', 'Kompresi dibatalkan oleh pengguna.');
    }
  };

  // Build and trigger ZIP download
  const handleDownloadZip = async () => {
    const finishedItems = items.filter(
      (it) =>
        (it.status === 'completed' || it.status === 'optimal' || it.status === 'target_not_reached') &&
        it.resultBlob
    );

    if (finishedItems.length === 0) {
      addToast('warning', 'Tidak ada file hasil kompresi untuk diunduh.');
      return;
    }

    setIsZipping(true);
    setZipProgress(0);

    try {
      const { zipBlob, zipFileName } = await createBatchZip(finishedItems, (progress) => {
        setZipProgress(progress);
      });
      triggerFileDownload(zipBlob, zipFileName);
      addToast('success', `File ZIP ${zipFileName} siap diunduh!`);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal membuat file ZIP';
      addToast('error', msg);
    } finally {
      setIsZipping(false);
      setZipProgress(0);
    }
  };

  // Compute overall summary
  const summary: CompressionSummary = useMemo(() => {
    let totalOriginalSize = 0;
    let totalResultSize = 0;
    let completedFiles = 0;
    let failedFiles = 0;
    let processedFiles = 0;

    items.forEach((it) => {
      totalOriginalSize += it.originalSize;
      if (it.status === 'completed' || it.status === 'optimal' || it.status === 'target_not_reached') {
        completedFiles++;
        processedFiles++;
        totalResultSize += it.resultSize !== undefined ? it.resultSize : it.originalSize;
      } else if (it.status === 'error') {
        failedFiles++;
        processedFiles++;
        totalResultSize += it.originalSize;
      } else if (it.status === 'processing') {
        processedFiles++;
      }
    });

    const totalSavedBytes = Math.max(0, totalOriginalSize - totalResultSize);
    const totalSavedPercentage = calculateSavedPercentage(totalOriginalSize, totalResultSize);

    return {
      totalFiles: items.length,
      processedFiles,
      completedFiles,
      failedFiles,
      totalOriginalSize,
      totalResultSize,
      totalSavedBytes,
      totalSavedPercentage,
    };
  }, [items]);

  const hasFinishedItems = summary.completedFiles > 0;
  const canStart = items.length > 0 && !isProcessing;

  return (
    <div className="min-h-screen flex flex-col bg-[#fbfbfa] dark:bg-[#101113] text-neutral-900 dark:text-neutral-100 transition-colors selection:bg-[#0052ff] selection:text-white">
      <Header
        darkMode={darkMode}
        onToggleDarkMode={handleToggleDarkMode}
        isProcessing={isProcessing}
      />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Workspace Title & Telemetry Header */}
        <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-neutral-200 dark:border-neutral-800">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#0052ff] dark:text-[#3b82f6] mb-1">
              <span>● WORKSPACE</span>
              <span className="text-neutral-300 dark:text-neutral-700">/</span>
              <span className="text-neutral-500 dark:text-neutral-400">ENGINE V1.0</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 dark:text-white">
              Kompresi Gambar Lokal &amp; Presisi
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 max-w-xl">
              Pangkas ukuran file gambar langsung di peramban tanpa kirim data ke server luar.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-xs font-mono text-neutral-600 dark:text-neutral-400 self-start sm:self-end">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>PRIVAT &amp; OFFLINE-READY</span>
          </div>
        </section>

        {/* Workflow Steps Indicator (Responsive) */}
        <nav aria-label="Alur kompresi" className="flex items-center gap-1.5 sm:gap-4 text-xs font-mono overflow-x-auto pb-0.5 scrollbar-none">
          {[
            { num: '01', label: 'PILIH GAMBAR', short: 'PILIH', active: items.length === 0, done: items.length > 0 },
            { num: '02', label: 'PARAMETER', short: 'ATUR', active: items.length > 0 && !hasFinishedItems, done: hasFinishedItems },
            { num: '03', label: 'EKSPOR FILE', short: 'EKSPOR', active: hasFinishedItems, done: false },
          ].map((step, index) => (
            <React.Fragment key={step.num}>
              {index > 0 && <span aria-hidden="true" className="h-px w-3 sm:w-10 bg-neutral-200 dark:border-neutral-800 shrink-0" />}
              <div
                className={`flex items-center gap-1 sm:gap-1.5 font-semibold shrink-0 ${
                  step.active
                    ? 'text-[#0052ff] dark:text-[#3b82f6]'
                    : step.done
                    ? 'text-neutral-900 dark:text-neutral-200'
                    : 'text-neutral-400 dark:text-neutral-600'
                }`}
              >
                <span className="text-[10px] sm:text-[11px] px-1 py-0.2 rounded border border-current">
                  {step.done ? '✓' : step.num}
                </span>
                <span className="hidden xs:inline">{step.label}</span>
                <span className="xs:hidden">{step.short}</span>
              </div>
            </React.Fragment>
          ))}
        </nav>

        {/* Dropzone Input */}
        <Dropzone
          onFilesSelected={handleFilesSelected}
          isLoadingFiles={isLoadingFiles}
          fileCount={items.length}
        />

        {/* Active Queue & Configuration Grid */}
        {items.length > 0 && (
          <div className="space-y-6 animate-fade-in">
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px] gap-6 items-start">
              {/* Queue List */}
              <section className="swiss-card p-4 sm:p-5">
                <FileList
                  items={items}
                  onRemoveItem={handleRemoveItem}
                  onClearAll={handleClearAll}
                  onPreviewItem={(item) => setPreviewItem(item)}
                  isProcessingBatch={isProcessing}
                />
              </section>

              {/* Sidebar Configuration Panel */}
              <aside className="lg:sticky lg:top-20 space-y-4">
                <SettingsPanel
                  settings={settings}
                  onChange={setSettings}
                  hasPngFiles={hasPngFiles}
                  disabled={isProcessing}
                />
              </aside>
            </div>

            {/* Results & Batch Download Telemetry Bar */}
            <ResultSummary
              summary={summary}
              isProcessing={isProcessing}
              isZipping={isZipping}
              zipProgress={zipProgress}
              overallProgress={overallProgress}
              onStartCompress={handleStartCompress}
              onCancelCompress={handleCancelCompress}
              onDownloadZip={handleDownloadZip}
              canStart={canStart}
              hasFinishedItems={hasFinishedItems}
            />
          </div>
        )}
      </main>

      {/* Before / After Split Slider Modal */}
      {previewItem && (
        <BeforeAfterViewer
          item={previewItem}
          onClose={() => setPreviewItem(null)}
        />
      )}

      {/* Full-screen drag overlay */}
      <FullPageDropOverlay isVisible={isWindowDragging} />

      {/* Floating Toast Notification Stack */}
      <Toast toasts={toasts} onDismiss={dismissToast} />

      {/* Minimalist Swiss Utility Micro-Footer */}
      <footer className="mt-auto py-3 sm:py-3.5 px-4 sm:px-6 border-t border-neutral-200/60 dark:border-neutral-800/60">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-mono text-neutral-400 dark:text-neutral-500">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/80" />
            <span>Pemrosesan lokal client-side · Tanpa upload server</span>
          </div>

          <div>
            <span>&copy; 2026 KempiZzz · Dibuat oleh </span>
            <a
              href="https://www.threads.com/@luthafiyyan_"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-600 dark:text-neutral-300 hover:text-[#0052ff] dark:hover:text-[#3b82f6] transition-colors underline decoration-neutral-300/60 dark:decoration-neutral-700/60"
            >
              Luthafiyyan
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
