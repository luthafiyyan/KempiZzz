import React, { useRef, useState } from 'react';
import { ActionBar } from './components/ActionBar';
import { CompareSlider } from './components/CompareSlider';
import { Dropzone } from './components/Dropzone';
import { Header } from './components/Header';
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
    addFiles,
    cancelPhoto,
    removePhoto,
    clearAll,
    selectCompare,
    dismissErrors,
  } = useCompressor();

  const addMoreInputRef = useRef<HTMLInputElement | null>(null);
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

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    if (items.length === 0) return;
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
      className="min-h-screen bg-paper text-ink"
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <Header />

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_300px] lg:items-start">
          {/* Kolom kiri: Input / Hasil */}
          <div className="min-w-0 space-y-5">
            {items.length === 0 ? (
              <>
                {rejectionErrors.length > 0 && (
                  <div
                    role="alert"
                    className="flex items-start justify-between gap-3 border border-ink bg-surface px-4 py-3 text-xs text-accent-text"
                  >
                    <ul className="space-y-1 font-mono">
                      {rejectionErrors.map((err, idx) => (
                        <li key={idx}>{err}</li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={dismissErrors}
                      aria-label="Tutup pesan"
                      className="text-muted hover:text-ink"
                    >
                      ✕
                    </button>
                  </div>
                )}
                <Dropzone onFilesSelected={addFiles} />
              </>
            ) : (
              <>
                <ResultSummary items={items} />

                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="text-base font-bold tracking-tight text-ink">
                      Hasil · {items.length} foto
                    </h2>

                    <input
                      ref={addMoreInputRef}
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
                      aria-label="Tambah foto"
                    />
                    <button
                      type="button"
                      onClick={() => addMoreInputRef.current?.click()}
                      className="border border-ink bg-surface px-3.5 py-1.5 text-xs font-semibold text-ink transition-colors hover:bg-head-bg"
                    >
                      Tambah foto
                    </button>
                  </div>

                  {rejectionErrors.length > 0 && (
                    <div
                      role="alert"
                      className="flex items-start justify-between gap-3 border border-ink bg-surface px-4 py-2.5 text-xs text-accent-text"
                    >
                      <ul className="space-y-1 font-mono">
                        {rejectionErrors.map((err, idx) => (
                          <li key={idx}>{err}</li>
                        ))}
                      </ul>
                      <button
                        type="button"
                        onClick={dismissErrors}
                        aria-label="Tutup pesan"
                        className="text-muted hover:text-ink"
                      >
                        ✕
                      </button>
                    </div>
                  )}

                  {isDraggingPage && (
                    <div className="border border-dashed border-ink bg-head-bg px-4 py-3 text-center font-mono text-xs text-ink">
                      Lepas foto untuk menambahkan ke antrian
                    </div>
                  )}

                  <ResultTable
                    items={items}
                    selectedCompareId={compareItem?.id ?? null}
                    onSelectCompare={selectCompare}
                    onDownload={handleDownloadSingle}
                    onCancel={cancelPhoto}
                    onRemove={removePhoto}
                  />

                  <ResultCard
                    items={items}
                    selectedCompareId={compareItem?.id ?? null}
                    onSelectCompare={selectCompare}
                    onDownload={handleDownloadSingle}
                    onCancel={cancelPhoto}
                    onRemove={removePhoto}
                  />

                  <ActionBar items={items} onClearAll={clearAll} />
                </div>
              </>
            )}
          </div>

          {/* Kolom kanan: Pengaturan & Pembanding */}
          <div className="space-y-6">
            <SettingsPanel
              settings={settings}
              onUpdate={updateSettings}
              hasPngInSameFormat={hasPngInSameFormat}
            />

            {compareItem && <CompareSlider key={compareItem.id} item={compareItem} />}
          </div>
        </div>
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
