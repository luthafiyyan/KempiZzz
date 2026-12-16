import React, { useEffect, useRef, useState } from 'react';
import { ActionBar } from './components/ActionBar';
import { CompareSlider } from './components/CompareSlider';
import { Dropzone } from './components/Dropzone';
import { Header } from './components/Header';
import { InfoSections } from './components/InfoSections';
import { ResultCard } from './components/ResultCard';
import { ResultSummary } from './components/ResultSummary';
import { ResultTable } from './components/ResultTable';
import { SettingsPanel } from './components/SettingsPanel';
import { CompressorProvider, useCompressor } from './hooks/useCompressor';
import type { PhotoItem } from './types';
import { getOutputName } from './utils/outputName';

const AppContent: React.FC = () => {
  const {
    items,
    rejectionErrors,
    selectedCompareId,
    settings,
    updateSettings,
    resetSettings,
    addFiles,
    cancelPhoto,
    retryPhoto,
    removePhoto,
    clearAll,
    selectCompare,
    dismissErrors,
  } = useCompressor();

  const filePickerRef = useRef<HTMLInputElement | null>(null);
  const [isDraggingPage, setIsDraggingPage] = useState(false);

  const hasPngInSameFormat =
    settings.format === 'same' && items.some((item) => item.mimeType === 'image/png');

  const compareItem =
    items.find(
      (i) =>
        i.id === selectedCompareId &&
        (i.status === 'done' || i.status === 'optimal') &&
        i.compressedUrl !== null
    ) ??
    items.find(
      (i) => (i.status === 'done' || i.status === 'optimal') && i.compressedUrl !== null
    ) ??
    null;

  // Support pasting images directly from clipboard (Ctrl+V / Cmd+V)
  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      if (!e.clipboardData) return;
      const pastedFiles: File[] = [];
      for (const item of Array.from(e.clipboardData.items)) {
        if (item.kind === 'file' && item.type.startsWith('image/')) {
          const file = item.getAsFile();
          if (file) pastedFiles.push(file);
        }
      }
      if (pastedFiles.length > 0) {
        addFiles(pastedFiles);
      }
    };
    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, [addFiles]);

  const handleDownloadSingle = (item: PhotoItem) => {
    if (!item.compressedUrl) return;
    const mime = item.compressedMimeType || item.mimeType;
    const filename = getOutputName(item.name, mime);
    const a = document.createElement('a');
    a.href = item.compressedUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleOpenPicker = () => {
    filePickerRef.current?.click();
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    if (items.length === 0) return;
    if (!e.dataTransfer.types.includes('Files')) return;
    e.preventDefault();
    if (!isDraggingPage) setIsDraggingPage(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    if (items.length === 0) return;
    if (e.currentTarget.contains(e.relatedTarget as Node)) return;
    setIsDraggingPage(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    if (items.length === 0) return;
    e.preventDefault();
    setIsDraggingPage(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      addFiles(e.dataTransfer.files);
    }
  };

  return (
    <div
      className="min-h-screen bg-canvas text-ink"
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <Header onPickFiles={handleOpenPicker} />

      <input
        ref={filePickerRef}
        type="file"
        multiple
        accept="image/jpeg,image/png,image/webp"
        onChange={(e) => {
          if (e.target.files && e.target.files.length > 0) {
            addFiles(e.target.files);
            e.target.value = '';
          }
        }}
        className="sr-only"
        aria-label="Pilih foto dari perangkat"
      />

      {/* Full-page drop overlay when batch is already active */}
      {isDraggingPage && items.length > 0 && (
        <div className="pointer-events-none fixed inset-0 z-40 flex items-center justify-center bg-canvas/85 p-6 backdrop-blur-sm">
          <div className="rounded-2xl border-2 border-dashed border-accent bg-surface px-10 py-8 text-center shadow-lg">
            <p className="text-lg font-bold text-ink">Lepaskan untuk menambah ke antrian</p>
            <p className="mt-1 text-sm text-muted">Foto akan otomatis dikompres dengan pengaturan saat ini</p>
          </div>
        </div>
      )}

      <main id="kompresor" className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 scroll-mt-20">
        {items.length === 0 && (
          <div className="mb-8 max-w-2xl">
            <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl [text-wrap:balance]">
              Kompres foto massal, langsung di browser Anda
            </h1>
            <p className="mt-3 text-base leading-relaxed text-muted">
              Perkecil ukuran JPG, PNG, dan WebP hingga jauh lebih ringan tanpa mengunggah berkas ke server dan tanpa mengurangi ketajaman visual.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px] lg:items-start">
          {/* Kolom Utama: Dropzone atau Workspace Hasil */}
          <div className="min-w-0 space-y-5">
            {rejectionErrors.length > 0 && (
              <div
                role="alert"
                className="flex items-start justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-danger"
              >
                <ul className="space-y-1">
                  {rejectionErrors.map((err, idx) => (
                    <li key={idx}>{err}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={dismissErrors}
                  aria-label="Tutup pesan kesalahan"
                  className="rounded p-1 text-red-600 hover:bg-red-100"
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
            )}

            {items.length === 0 ? (
              <Dropzone onFilesSelected={addFiles} />
            ) : (
              <>
                <ResultSummary items={items} />

                {compareItem && (
                  <CompareSlider
                    key={compareItem.id}
                    item={compareItem}
                    onDownload={handleDownloadSingle}
                  />
                )}

                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <h2 className="text-base font-bold tracking-tight text-ink">
                        Daftar Foto ({items.length})
                      </h2>
                      <p className="text-xs text-muted">
                        Klik salah satu baris untuk melihat perbandingan visual di atas.
                      </p>
                    </div>
                  </div>

                  <ResultTable
                    items={items}
                    selectedCompareId={compareItem?.id ?? null}
                    onSelectCompare={selectCompare}
                    onDownload={handleDownloadSingle}
                    onCancel={cancelPhoto}
                    onRetry={retryPhoto}
                    onRemove={removePhoto}
                  />

                  <ResultCard
                    items={items}
                    selectedCompareId={compareItem?.id ?? null}
                    onSelectCompare={selectCompare}
                    onDownload={handleDownloadSingle}
                    onCancel={cancelPhoto}
                    onRetry={retryPhoto}
                    onRemove={removePhoto}
                  />

                  <ActionBar
                    items={items}
                    onClearAll={clearAll}
                    onAddMore={handleOpenPicker}
                  />
                </div>
              </>
            )}
          </div>

          {/* Kolom Samping: Pengaturan Kompresi */}
          <div className="lg:sticky lg:top-20">
            <SettingsPanel
              settings={settings}
              onUpdate={updateSettings}
              onReset={resetSettings}
              hasPngInSameFormat={hasPngInSameFormat}
            />
          </div>
        </div>

        <InfoSections />
      </main>
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <CompressorProvider>
      <AppContent />
    </CompressorProvider>
  );
};

export default App;
