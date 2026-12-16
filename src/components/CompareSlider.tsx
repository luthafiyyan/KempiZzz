import React, { useCallback, useRef, useState } from 'react';
import type { PhotoItem } from '../types';
import { formatBytes, formatSavedPercent } from '../utils/formatBytes';

interface CompareSliderProps {
  item: PhotoItem;
  onDownload: (item: PhotoItem) => void;
}

type ViewMode = 'split' | 'side';
type BackdropMode = 'light' | 'checker' | 'dark';

export const CompareSlider: React.FC<CompareSliderProps> = ({ item, onDownload }) => {
  const [position, setPosition] = useState(50);
  const [viewMode, setViewMode] = useState<ViewMode>('split');
  const [backdrop, setBackdrop] = useState<BackdropMode>('checker');
  const [isDraggingHandle, setIsDraggingHandle] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const ratio = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, Math.round(ratio * 10) / 10)));
  }, []);

  if (!item.compressedUrl || item.compressedSize === null) {
    return null;
  }

  const backdropClass =
    backdrop === 'checker'
      ? 'checkerboard-bg'
      : backdrop === 'dark'
        ? 'bg-slate-900'
        : 'bg-white';

  const savedPercent = formatSavedPercent(item.originalSize, item.compressedSize);

  return (
    <section
      id="compare-stage"
      aria-label="Pratinjau Perbandingan"
      className="animate-enter scroll-mt-20 rounded-2xl border border-border bg-surface shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
    >
      {/* Header bar */}
      <div className="space-y-3 border-b border-border px-4 sm:px-5 py-3.5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-sm font-semibold text-ink">{item.name}</h3>
            <p className="mt-0.5 flex flex-wrap items-center gap-x-1.5 text-xs text-muted">
              <span className="font-mono tabular-nums">{formatBytes(item.originalSize)}</span>
              <span aria-hidden="true">→</span>
              <span className="font-mono font-semibold tabular-nums text-ink">
                {formatBytes(item.compressedSize)}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono font-semibold tabular-nums text-success">
                {savedPercent === '0%' ? 'Sudah optimal' : `Hemat ${savedPercent.replace('-', '')}`}
              </span>
            </p>
          </div>

          <button
            type="button"
            onClick={() => onDownload(item)}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-ink transition-[transform,background-color] duration-150 hover:bg-subtle active:scale-[0.98] whitespace-nowrap shrink-0"
          >
            <svg
              className="h-3.5 w-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path
                d="M12 4v12m0 0-4-4m4 4 4-4M4 18v1a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Unduh</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          {/* View mode toggle */}
          <div
            className="grid grid-cols-2 flex-1 sm:flex-initial rounded-lg bg-subtle p-0.5 text-xs"
            role="group"
            aria-label="Mode tampilan"
          >
            <button
              type="button"
              onClick={() => setViewMode('split')}
              className={`min-h-[34px] rounded-md px-2.5 py-1 transition-colors whitespace-nowrap ${
                viewMode === 'split'
                  ? 'bg-surface font-semibold text-ink shadow-sm'
                  : 'font-medium text-muted hover:text-ink'
              }`}
            >
              Geser
            </button>
            <button
              type="button"
              onClick={() => setViewMode('side')}
              className={`min-h-[34px] rounded-md px-2.5 py-1 transition-colors whitespace-nowrap ${
                viewMode === 'side'
                  ? 'bg-surface font-semibold text-ink shadow-sm'
                  : 'font-medium text-muted hover:text-ink'
              }`}
            >
              Berdampingan
            </button>
          </div>

          {/* Backdrop selector */}
          <div
            className="grid grid-cols-3 flex-1 sm:flex-initial rounded-lg bg-subtle p-0.5 text-xs"
            role="group"
            aria-label="Latar pratinjau"
          >
            <button
              type="button"
              onClick={() => setBackdrop('light')}
              title="Latar putih"
              className={`min-h-[34px] rounded-md px-2 py-1 transition-colors whitespace-nowrap ${
                backdrop === 'light'
                  ? 'bg-surface font-semibold text-ink shadow-sm'
                  : 'font-medium text-muted hover:text-ink'
              }`}
            >
              Terang
            </button>
            <button
              type="button"
              onClick={() => setBackdrop('checker')}
              title="Latar transparan"
              className={`min-h-[34px] rounded-md px-2 py-1 transition-colors whitespace-nowrap ${
                backdrop === 'checker'
                  ? 'bg-surface font-semibold text-ink shadow-sm'
                  : 'font-medium text-muted hover:text-ink'
              }`}
            >
              Pola
            </button>
            <button
              type="button"
              onClick={() => setBackdrop('dark')}
              title="Latar gelap"
              className={`min-h-[34px] rounded-md px-2 py-1 transition-colors whitespace-nowrap ${
                backdrop === 'dark'
                  ? 'bg-surface font-semibold text-ink shadow-sm'
                  : 'font-medium text-muted hover:text-ink'
              }`}
            >
              Gelap
            </button>
          </div>
        </div>
      </div>

      {/* Interactive comparison canvas */}
      <div className="p-3.5 sm:p-5">
        {viewMode === 'split' ? (
          <>
            <div
              ref={containerRef}
              onPointerDown={(e) => {
                draggingRef.current = true;
                setIsDraggingHandle(true);
                e.currentTarget.setPointerCapture(e.pointerId);
                updateFromClientX(e.clientX);
              }}
              onPointerMove={(e) => {
                if (!draggingRef.current) return;
                updateFromClientX(e.clientX);
              }}
              onPointerUp={(e) => {
                draggingRef.current = false;
                setIsDraggingHandle(false);
                if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                  e.currentTarget.releasePointerCapture(e.pointerId);
                }
              }}
              onPointerCancel={() => {
                draggingRef.current = false;
                setIsDraggingHandle(false);
              }}
              onKeyDown={(e) => {
                if (e.key === 'ArrowLeft') {
                  e.preventDefault();
                  setPosition((p) => Math.max(0, p - 2));
                } else if (e.key === 'ArrowRight') {
                  e.preventDefault();
                  setPosition((p) => Math.min(100, p + 2));
                }
              }}
              tabIndex={0}
              role="slider"
              aria-label="Geser pembanding gambar sebelum dan sesudah"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(position)}
              className={`relative aspect-[4/3] sm:aspect-[16/10] w-full cursor-ew-resize overflow-hidden rounded-xl border border-border select-none touch-pan-y focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent ${backdropClass}`}
            >
              {/* Sebelum */}
              <img
                src={item.originalUrl}
                alt={`Sebelum: ${item.name}`}
                className="pointer-events-none absolute inset-0 h-full w-full object-contain"
                draggable={false}
              />

              {/* Sesudah */}
              <img
                src={item.compressedUrl}
                alt={`Sesudah: ${item.name}`}
                className="pointer-events-none absolute inset-0 h-full w-full object-contain"
                style={{ clipPath: `inset(0 0 0 ${position}%)` }}
                draggable={false}
              />

              {/* Subtle labels inside canvas */}
              <div className="pointer-events-none absolute left-2.5 top-2.5 sm:left-3 sm:top-3 max-w-[44%] truncate rounded-md bg-slate-900/75 px-2 py-1 text-[10px] sm:text-[11px] font-medium text-white backdrop-blur-sm">
                Asli · {formatBytes(item.originalSize)}
              </div>
              <div className="pointer-events-none absolute right-2.5 top-2.5 sm:right-3 sm:top-3 max-w-[44%] truncate rounded-md bg-slate-900/75 px-2 py-1 text-[10px] sm:text-[11px] font-medium text-white backdrop-blur-sm">
                Hasil · {formatBytes(item.compressedSize)}
              </div>

              {/* Divider handle */}
              <div
                className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_0_1px_rgba(15,23,42,0.25)]"
                style={{ left: `${position}%` }}
                aria-hidden="true"
              >
                <div
                  className={`absolute left-1/2 top-1/2 flex h-10 w-10 sm:h-8 sm:w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-slate-300 bg-white text-ink shadow-md transition-transform duration-150 ${
                    isDraggingHandle ? 'scale-110 border-accent text-accent' : ''
                  }`}
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      d="m9 18-6-6 6-6M15 6l6 6-6 6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            </div>

            <div className="mt-3 flex items-center gap-3">
              <span className="text-[11px] font-medium text-muted whitespace-nowrap">Asli</span>
              <input
                type="range"
                min={0}
                max={100}
                value={position}
                onChange={(e) => setPosition(Number(e.target.value))}
                aria-label="Posisi slider perbandingan"
                className="studio-slider"
                style={{
                  background: `linear-gradient(to right, #2563EB 0%, #2563EB ${position}%, #E2E8F0 ${position}%, #E2E8F0 100%)`,
                }}
              />
              <span className="text-[11px] font-medium text-muted whitespace-nowrap">Hasil</span>
            </div>
          </>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <div className="mb-1.5 flex items-center justify-between text-xs">
                <span className="font-medium text-muted">Asli</span>
                <span className="font-mono tabular-nums text-ink">
                  {formatBytes(item.originalSize)}
                </span>
              </div>
              <div
                className={`aspect-[4/3] w-full overflow-hidden rounded-xl border border-border ${backdropClass}`}
              >
                <img
                  src={item.originalUrl}
                  alt={`Sebelum: ${item.name}`}
                  className="h-full w-full object-contain"
                />
              </div>
            </div>
            <div>
              <div className="mb-1.5 flex items-center justify-between text-xs">
                <span className="font-medium text-muted">Hasil kompres</span>
                <span className="font-mono font-semibold tabular-nums text-success">
                  {formatBytes(item.compressedSize)}
                </span>
              </div>
              <div
                className={`aspect-[4/3] w-full overflow-hidden rounded-xl border border-border ${backdropClass}`}
              >
                <img
                  src={item.compressedUrl}
                  alt={`Sesudah: ${item.name}`}
                  className="h-full w-full object-contain"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
