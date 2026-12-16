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
  return (
    <div className="space-y-3 md:hidden">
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
            onClick={() => {
              if (isCompleted) onSelectCompare(item.id);
            }}
            className={`rounded-2xl border bg-surface p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors ${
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
                  <p className="truncate text-sm font-semibold text-ink">{item.name}</p>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemove(item.id);
                    }}
                    aria-label={`Hapus ${item.name}`}
                    className="-mr-1 -mt-1 rounded-lg p-1.5 text-muted hover:bg-subtle hover:text-ink"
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
                <p className="mt-0.5 font-mono text-[11px] tabular-nums text-muted">
                  {origDims}
                  {compDims}
                </p>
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

            <div
              className="mt-3 flex items-center justify-between border-t border-border pt-3"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-xs">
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
                    Optimal
                  </span>
                )}
                {item.status === 'processing' && (
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-20 overflow-hidden rounded-full bg-subtle">
                      <div
                        className="h-full rounded-full bg-accent transition-all duration-150"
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

              <div>
                {isCompleted && (
                  <button
                    type="button"
                    onClick={() => onDownload(item)}
                    className="rounded-lg border border-border bg-surface px-3.5 py-1.5 text-xs font-semibold text-ink hover:bg-subtle"
                  >
                    Unduh
                  </button>
                )}
                {(item.status === 'processing' || item.status === 'queued') && (
                  <button
                    type="button"
                    onClick={() => onCancel(item.id)}
                    className="rounded-lg border border-border bg-surface px-3.5 py-1.5 text-xs font-semibold text-ink hover:bg-subtle"
                  >
                    Batal
                  </button>
                )}
                {item.status === 'failed' && (
                  <button
                    type="button"
                    onClick={() => onRetry(item.id)}
                    className="rounded-lg border border-border bg-surface px-3.5 py-1.5 text-xs font-semibold text-accent hover:bg-accent-soft"
                  >
                    Ulangi
                  </button>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
