import React from 'react';
import type { PhotoItem } from '../types';
import { formatBytes, formatSavedPercent } from '../utils/formatBytes';

interface ResultTableProps {
  items: PhotoItem[];
  selectedCompareId: string | null;
  onSelectCompare: (id: string) => void;
  onDownload: (item: PhotoItem) => void;
  onCancel: (id: string) => void;
  onRemove: (id: string) => void;
}

function formatDimensions(item: PhotoItem): string {
  const orig = item.originalDimensions
    ? `${item.originalDimensions.width}×${item.originalDimensions.height}`
    : '…';
  if (!item.compressedDimensions) return orig;
  const comp = `${item.compressedDimensions.width}×${item.compressedDimensions.height}`;
  return `${orig} → ${comp}`;
}

export const ResultTable: React.FC<ResultTableProps> = ({
  items,
  selectedCompareId,
  onSelectCompare,
  onDownload,
  onCancel,
  onRemove,
}) => {
  const completed = items.filter(
    (i) => (i.status === 'done' || i.status === 'optimal') && i.compressedSize !== null
  );
  const totalOriginal = completed.reduce((acc, i) => acc + i.originalSize, 0);
  const totalCompressed = completed.reduce((acc, i) => acc + (i.compressedSize ?? 0), 0);
  const totalSavedPercent =
    completed.length > 0 ? formatSavedPercent(totalOriginal, totalCompressed) : '0%';

  return (
    <div className="hidden overflow-x-auto border border-ink bg-surface md:block">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="border-b border-ink bg-head-bg font-mono text-[11px] uppercase tracking-wider text-muted">
            <th className="px-4 py-2.5 font-medium">FOTO</th>
            <th className="px-3 py-2.5 text-right font-medium">SEBELUM</th>
            <th className="px-3 py-2.5 text-right font-medium">SESUDAH</th>
            <th className="px-3 py-2.5 text-right font-medium">HEMAT</th>
            <th className="px-3 py-2.5 font-medium">STATUS</th>
            <th className="px-4 py-2.5 text-right font-medium">
              <span className="sr-only">Aksi</span>
            </th>
          </tr>
        </thead>

        <tbody>
          {items.map((item) => {
            const isCompleted = item.status === 'done' || item.status === 'optimal';
            const isSelected = item.id === selectedCompareId;
            return (
              <tr
                key={item.id}
                tabIndex={isCompleted ? 0 : undefined}
                onClick={() => {
                  if (isCompleted) onSelectCompare(item.id);
                }}
                onKeyDown={(e) => {
                  if (isCompleted && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault();
                    onSelectCompare(item.id);
                  }
                }}
                className={`border-b border-line-soft transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink ${
                  isCompleted ? 'cursor-pointer hover:bg-paper/60' : ''
                } ${isSelected ? 'border-l-2 border-l-ink bg-paper/80' : ''}`}
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.compressedUrl || item.originalUrl}
                      alt={item.name}
                      className="h-10 w-10 shrink-0 border border-line-soft bg-paper object-cover"
                    />
                    <div className="min-w-0">
                      <p className="max-w-[200px] truncate text-sm font-semibold text-ink">
                        {item.name}
                      </p>
                      <p className="font-mono text-[11px] tabular-nums text-muted">
                        {formatDimensions(item)}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="px-3 py-3 text-right font-mono text-xs tabular-nums text-ink">
                  {formatBytes(item.originalSize)}
                </td>

                <td className="px-3 py-3 text-right font-mono text-xs tabular-nums text-ink">
                  {item.compressedSize !== null ? formatBytes(item.compressedSize) : '—'}
                </td>

                <td className="px-3 py-3 text-right font-mono text-xs font-semibold tabular-nums text-accent-text">
                  {item.compressedSize !== null
                    ? formatSavedPercent(item.originalSize, item.compressedSize)
                    : '—'}
                </td>

                <td className="px-3 py-3 font-mono text-xs text-ink">
                  {item.status === 'done' && (
                    <span className="inline-flex items-center gap-1.5">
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
                      <div className="h-1.5 w-16 overflow-hidden bg-line-soft">
                        <div
                          className="h-full bg-accent transition-all duration-150"
                          style={{ width: `${item.progress}%` }}
                        />
                      </div>
                      <span className="tabular-nums text-muted">{item.progress}%</span>
                    </div>
                  )}
                  {item.status === 'queued' && (
                    <span className="text-muted">Antri</span>
                  )}
                  {item.status === 'failed' && (
                    <span className="text-accent-text" title={item.error}>
                      {item.error === 'Dibatalkan' ? 'Dibatalkan' : 'Gagal'}
                    </span>
                  )}
                </td>

                <td
                  className="px-4 py-3 text-right"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="inline-flex items-center gap-2">
                    {isCompleted && (
                      <button
                        type="button"
                        onClick={() => onDownload(item)}
                        className="border border-ink bg-surface px-3 py-1 text-xs font-semibold text-ink transition-colors hover:bg-head-bg"
                      >
                        Unduh
                      </button>
                    )}
                    {(item.status === 'processing' || item.status === 'queued') && (
                      <button
                        type="button"
                        onClick={() => onCancel(item.id)}
                        className="border border-ink bg-surface px-3 py-1 text-xs font-semibold text-ink transition-colors hover:bg-head-bg"
                      >
                        Batal
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onRemove(item.id)}
                      aria-label={`Hapus ${item.name}`}
                      className="px-1.5 py-1 text-sm text-muted transition-colors hover:text-ink"
                    >
                      ✕
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>

        <tfoot>
          <tr className="border-t border-ink bg-head-bg font-mono text-xs font-semibold text-ink">
            <td className="px-4 py-2.5">
              Total · {completed.length} dari {items.length} selesai
            </td>
            <td className="px-3 py-2.5 text-right tabular-nums">
              {formatBytes(totalOriginal)}
            </td>
            <td className="px-3 py-2.5 text-right tabular-nums">
              {formatBytes(totalCompressed)}
            </td>
            <td className="px-3 py-2.5 text-right tabular-nums text-accent-text">
              {totalSavedPercent}
            </td>
            <td colSpan={2} />
          </tr>
        </tfoot>
      </table>
    </div>
  );
};
