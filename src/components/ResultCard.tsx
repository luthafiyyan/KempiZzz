import React from 'react';
import type { PhotoItem } from '../types';
import { formatBytes, formatSavedPercent } from '../utils/formatBytes';

interface ResultCardProps {
  items: PhotoItem[];
  selectedCompareId: string | null;
  onSelectCompare: (id: string) => void;
  onDownload: (item: PhotoItem) => void;
  onCancel: (id: string) => void;
  onRemove: (id: string) => void;
}

export const ResultCard: React.FC<ResultCardProps> = ({
  items,
  selectedCompareId,
  onSelectCompare,
  onDownload,
  onCancel,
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
            className={`border border-ink bg-surface p-3.5 ${
              isSelected ? 'ring-1 ring-ink' : ''
            }`}
          >
            <div className="flex items-start gap-3">
              <img
                src={item.compressedUrl || item.originalUrl}
                alt={item.name}
                className="h-12 w-12 shrink-0 border border-line-soft bg-paper object-cover"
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
                    className="text-sm text-muted hover:text-ink"
                  >
                    ✕
                  </button>
                </div>
                <p className="font-mono text-[11px] tabular-nums text-muted">
                  {origDims}
                  {compDims}
                </p>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2 border-t border-line-soft pt-2.5 font-mono text-xs">
              <div>
                <p className="text-[10px] uppercase text-muted">Sebelum</p>
                <p className="tabular-nums text-ink">{formatBytes(item.originalSize)}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase text-muted">Sesudah</p>
                <p className="tabular-nums text-ink">
                  {item.compressedSize !== null ? formatBytes(item.compressedSize) : '—'}
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase text-muted">Hemat</p>
                <p className="font-semibold tabular-nums text-accent-text">
                  {item.compressedSize !== null
                    ? formatSavedPercent(item.originalSize, item.compressedSize)
                    : '—'}
                </p>
              </div>
            </div>

            <div
              className="mt-3 flex items-center justify-between border-t border-line-soft pt-2.5"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="font-mono text-xs">
                {item.status === 'done' && (
                  <span className="inline-flex items-center gap-1.5 text-ink">
                    <span className="inline-block h-2 w-2 bg-ink" aria-hidden="true" />
                    Selesai
                  </span>
                )}
                {item.status === 'optimal' && (
                  <span className="inline-flex items-center gap-1.5 text-muted">
                    <span
                      className="inline-block h-2 w-2 border border-ink"
                      aria-hidden="true"
                    />
                    Sudah optimal
                  </span>
                )}
                {item.status === 'processing' && (
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-20 overflow-hidden bg-line-soft">
                      <div
                        className="h-full bg-accent transition-all duration-150"
                        style={{ width: `${item.progress}%` }}
                      />
                    </div>
                    <span className="tabular-nums text-muted">{item.progress}%</span>
                  </div>
                )}
                {item.status === 'queued' && <span className="text-muted">Antri</span>}
                {item.status === 'failed' && (
                  <span className="text-accent-text">
                    {item.error === 'Dibatalkan' ? 'Dibatalkan' : 'Gagal'}
                  </span>
                )}
              </div>

              <div>
                {isCompleted && (
                  <button
                    type="button"
                    onClick={() => onDownload(item)}
                    className="border border-ink bg-surface px-3 py-1 text-xs font-semibold text-ink hover:bg-head-bg"
                  >
                    Unduh
                  </button>
                )}
                {(item.status === 'processing' || item.status === 'queued') && (
                  <button
                    type="button"
                    onClick={() => onCancel(item.id)}
                    className="border border-ink bg-surface px-3 py-1 text-xs font-semibold text-ink hover:bg-head-bg"
                  >
                    Batal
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
