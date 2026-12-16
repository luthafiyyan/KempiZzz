import React from 'react';
import type { PhotoItem } from '../types';
import { formatBytes, formatSavedPercent } from '../utils/formatBytes';

interface ResultCardProps {
  items: PhotoItem[];
  selectedCompareId: string | null;
  onSelectCompare: (id: string) => void;
  onDownload: (item: PhotoItem) => void;
  onCancel: (id: string) => void;
  onRetry: (id: string) => void;
  onRemove: (id: string) => void;
}

export const ResultCard: React.FC<ResultCardProps> = ({
  items,
  selectedCompareId,
  onSelectCompare,
  onDownload,
  onCancel,
  onRetry,
  onRemove,
}) => {
  const handleCompareClick = (id: string) => {
    onSelectCompare(id);
    window.requestAnimationFrame(() => {
      document.getElementById('compare-stage')?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    });
  };

  return (
    <div className="animate-enter space-y-3 md:hidden">
      {items.map((item) => {
        const isCompleted = item.status === 'done' || item.status === 'optimal';
        const isSelected = item.id === selectedCompareId;
        const origDims = item.originalDimensions
          ? `${item.originalDimensions.width}×${item.originalDimensions.height}`
          : '…';
        const compDims = item.compressedDimensions
          ? ` → ${item.compressedDimensions.width}×${item.compressedDimensions.height}`
          : '';

        return (
          <div
            key={item.id}
            className={`rounded-2xl border bg-surface p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors duration-150 ${
              isSelected ? 'border-accent bg-accent-soft/30' : 'border-border'
            }`}
          >
            <div className="flex items-start gap-3">
              <img
                src={item.compressedUrl || item.originalUrl}
                alt={item.name}
                className="h-12 w-12 shrink-0 rounded-lg border border-border bg-subtle object-cover"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-ink">{item.name}</p>
                    <p className="mt-0.5 truncate font-mono text-[11px] tabular-nums text-muted">
                      {origDims}
                      {compDims}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemove(item.id)}
                    aria-label={`Hapus ${item.name}`}
                    className="-mr-2 -mt-1.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-muted hover:bg-subtle hover:text-ink"
                  >
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
                    </svg>
                  </button>
                </div>

                <div className="mt-1.5 text-xs">
                  {item.status === 'done' && (
                    <span className="inline-flex items-center gap-1.5 font-medium text-success">
                      <svg
                        className="h-3.5 w-3.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        aria-hidden="true"
                      >
                        <path d="m5 13 4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      Selesai
                    </span>
                  )}
                  {item.status === 'optimal' && (
                    <span className="inline-flex items-center gap-1.5 font-medium text-muted">
                      <svg
                        className="h-3.5 w-3.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="9" />
                        <path d="m9 12 2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      Optimal
                    </span>
                  )}
                  {item.status === 'processing' && (
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 flex-1 max-w-[140px] overflow-hidden rounded-full bg-subtle">
                        <div
                          className="h-full rounded-full bg-accent transition-[width] duration-150"
                          style={{ width: `${item.progress}%` }}
                        />
                      </div>
                      <span className="font-mono text-[11px] tabular-nums text-muted">
                        {item.progress}%
                      </span>
                    </div>
                  )}
                  {item.status === 'queued' && (
                    <span className="font-medium text-muted">Dalam antrian</span>
                  )}
                  {item.status === 'failed' && (
                    <span className="font-medium text-danger">
                      {item.error === 'Dibatalkan' ? 'Dibatalkan' : 'Gagal'}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2 border-t border-border pt-3 text-xs">
              <div>
                <p className="text-[11px] text-muted">Sebelum</p>
                <p className="mt-0.5 font-mono tabular-nums text-ink">
                  {formatBytes(item.originalSize)}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-muted">Sesudah</p>
                <p className="mt-0.5 font-mono font-medium tabular-nums text-ink">
                  {item.compressedSize !== null ? formatBytes(item.compressedSize) : '—'}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-muted">Hemat</p>
                <p className="mt-0.5 font-mono font-semibold tabular-nums text-success">
                  {item.compressedSize !== null
                    ? formatSavedPercent(item.originalSize, item.compressedSize)
                    : '—'}
                </p>
              </div>
            </div>

            <div className="mt-3 border-t border-border pt-3">
              {isCompleted && (
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleCompareClick(item.id)}
                    className={`min-h-[42px] rounded-xl border px-3 py-2 text-xs font-semibold transition-[transform,background-color] duration-150 active:scale-[0.97] whitespace-nowrap ${
                      isSelected
                        ? 'border-accent bg-accent-soft text-accent'
                        : 'border-border bg-surface text-muted hover:bg-subtle hover:text-ink'
                    }`}
                  >
                    {isSelected ? 'Dipratinjau' : 'Bandingkan'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onDownload(item)}
                    className="min-h-[42px] rounded-xl border border-border bg-surface px-3 py-2 text-xs font-semibold text-ink transition-transform active:scale-[0.97] hover:bg-subtle whitespace-nowrap"
                  >
                    Unduh
                  </button>
                </div>
              )}
              {(item.status === 'processing' || item.status === 'queued') && (
                <button
                  type="button"
                  onClick={() => onCancel(item.id)}
                  className="min-h-[42px] w-full rounded-xl border border-border bg-surface px-3.5 py-2 text-xs font-semibold text-ink transition-transform active:scale-[0.97] hover:bg-subtle"
                >
                  Batal
                </button>
              )}
              {item.status === 'failed' && (
                <button
                  type="button"
                  onClick={() => onRetry(item.id)}
                  className="min-h-[42px] w-full rounded-xl border border-border bg-surface px-3.5 py-2 text-xs font-semibold text-accent transition-transform active:scale-[0.97] hover:bg-accent-soft"
                >
                  Ulangi
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
