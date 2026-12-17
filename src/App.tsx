import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ActionBar } from './components/ActionBar';
import { CompareSlider } from './components/CompareSlider';
import { Header, type AppView } from './components/Header';
import { InfoView } from './components/InfoView';
import { LandingPage } from './components/LandingPage';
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
  const [activeView, setActiveView] = useState<AppView>('kompresor');
  const [mobileSettingsOpen, setMobileSettingsOpen] = useState(false);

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

  const settingsSummary = [
    settings.targetSizeKB !== null
      ? `Target ≤ ${settings.targetSizeKB} KB`
      : `Kualitas ${settings.quality}%`,
    settings.maxWidth === 'original' ? 'Dimensi asli' : `Maks. ${settings.maxWidth}px`,
    settings.format === 'same'
      ? 'Format asli'
      : settings.format === 'image/webp'
        ? 'WebP'
        : 'JPEG',
  ].join(' · ');

  const handleAddFiles = useCallback(
    (files: FileList | File[]) => {
      addFiles(files);
      setActiveView('kompresor');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [addFiles]
  );

  const handleNavigate = useCallback(
    (view: AppView) => {
      if (items.length === 0) {
        setActiveView('kompresor');
        if (view === 'kompresor') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          window.setTimeout(() => {
            document.getElementById(view)?.scrollIntoView({ behavior: 'smooth' });
          }, 60);
        }
        return;
      }
      setActiveView(view);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [items.length]
  );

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
        handleAddFiles(pastedFiles);
      }
    };
    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, [handleAddFiles]);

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
    if (items.length === 0 && activeView === 'kompresor') return;
    if (!e.dataTransfer.types.includes('Files')) return;
    e.preventDefault();
    if (!isDraggingPage) setIsDraggingPage(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    if (items.length === 0 && activeView === 'kompresor') return;
    if (e.currentTarget.contains(e.relatedTarget as Node)) return;
    setIsDraggingPage(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    if (items.length === 0 && activeView === 'kompresor') return;
    e.preventDefault();
    setIsDraggingPage(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleAddFiles(e.dataTransfer.files);
    }
  };

  return (
    <div
      className="min-h-screen bg-canvas text-ink"
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <Header
        activeView={activeView}
        itemCount={items.length}
        onNavigate={handleNavigate}
        onPickFiles={handleOpenPicker}
      />

      <input
        ref={filePickerRef}
        type="file"
        multiple
        accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
        onChange={(e) => {
          if (e.target.files && e.target.files.length > 0) {
            handleAddFiles(e.target.files);
            e.target.value = '';
          }
        }}
        className="sr-only"
        aria-label="Pilih foto dari perangkat"
      />

      {/* Full-page drop overlay when batch is active or user is on another menu view */}
      {isDraggingPage && (items.length > 0 || activeView !== 'kompresor') && (
        <div className="animate-fade pointer-events-none fixed inset-0 z-40 flex items-center justify-center bg-canvas/85 p-6 backdrop-blur-sm">
          <div className="animate-enter rounded-2xl border-2 border-dashed border-accent bg-surface px-8 py-7 sm:px-10 sm:py-8 text-center shadow-lg">
            <p className="text-base sm:text-lg font-bold text-ink">
              {items.length > 0
                ? 'Lepaskan untuk menambah ke antrian'
                : 'Lepaskan foto untuk mulai mengompres'}
            </p>
            <p className="mt-1 text-xs sm:text-sm text-muted">
              Foto akan langsung diproses di lembar kerja dengan pengaturan saat ini
            </p>
          </div>
        </div>
      )}

      <main className="mx-auto max-w-6xl px-4 py-5 sm:px-6 sm:py-8">
        {activeView !== 'kompresor' ? (
          <InfoView
            view={activeView}
            hasActiveItems={items.length > 0}
            onBackToWorkspace={() => setActiveView('kompresor')}
            onPickFiles={handleOpenPicker}
          />
        ) : items.length === 0 ? (
          <>
            {rejectionErrors.length > 0 && (
              <div
                role="alert"
                className="animate-enter mb-6 flex items-start justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-danger"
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

            <LandingPage
              onFilesSelected={handleAddFiles}
              onPickFiles={handleOpenPicker}
              onNavigate={handleNavigate}
            />
          </>
        ) : (
          <div className="animate-enter grid grid-cols-1 gap-5 lg:grid-cols-[1fr_320px] lg:items-start lg:gap-6">
            {/* Lembar Kerja Fokus Kompresi */}
            <div className="min-w-0 space-y-4 sm:space-y-5">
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
                    className="rounded p-1.5 text-red-600 hover:bg-red-100"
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

              <ResultSummary items={items} />

              {/* Mobile & Tablet inline collapsible Settings Bar (always reachable without scrolling down) */}
              <div className="lg:hidden space-y-3">
                <button
                  type="button"
                  aria-expanded={mobileSettingsOpen}
                  onClick={() => setMobileSettingsOpen((prev) => !prev)}
                  className="flex min-h-[52px] w-full items-center justify-between gap-3 rounded-2xl border border-border bg-surface px-4 py-3 text-left shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors hover:bg-subtle/40"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-ink">Pengaturan Kompresi</p>
                    <p className="mt-0.5 font-mono text-[11px] leading-relaxed text-muted">
                      {settingsSummary}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent whitespace-nowrap shrink-0">
                    <span>{mobileSettingsOpen ? 'Tutup' : 'Ubah'}</span>
                    <svg
                      className={`h-4 w-4 transition-transform duration-200 ${
                        mobileSettingsOpen ? 'rotate-180' : ''
                      }`}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </button>

                {mobileSettingsOpen && (
                  <div className="animate-slide-down">
                    <SettingsPanel
                      settings={settings}
                      onUpdate={updateSettings}
                      onReset={resetSettings}
                      hasPngInSameFormat={hasPngInSameFormat}
                    />
                  </div>
                )}
              </div>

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
                      <span className="hidden md:inline">
                        Klik salah satu baris untuk melihat perbandingan visual di atas.
                      </span>
                      <span className="md:hidden">
                        Ketuk Bandingkan pada foto untuk memeriksa hasilnya di atas.
                      </span>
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
            </div>

            {/* Kolom Samping Desktop: Pengaturan Kompresi */}
            <div className="hidden lg:block lg:sticky lg:top-20">
              <SettingsPanel
                settings={settings}
                onUpdate={updateSettings}
                onReset={resetSettings}
                hasPngInSameFormat={hasPngInSameFormat}
              />
            </div>
          </div>
        )}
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
