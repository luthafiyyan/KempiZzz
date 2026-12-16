import React from 'react';
import type { PhotoItem } from '../types';
import { formatBytes, formatSavedPercent } from '../utils/formatBytes';

interface ResultTableProps {
  items: PhotoItem[];
  selectedCompareId: string | null;
  onSelectCompare: (id: string) => void;
  onDownload: (item: PhotoItem) => void;
  onCancel: (id: string) => void;
  onRetry: (id: string) => void;
  onRemove: (id: string) => void;
}

function formatDimensions(item: PhotoItem): string {
  const orig = item.originalDimensions
    ? `${item.originalDimensions.width}×${item.originalDimensions.height}`
    : '…';
  if (!item.compressedDimensions) return orig;
  const comp = `${item.compressedDimensions.width}×${item.compressedDimensions.height}`;
  return orig === comp ? orig : `${orig} → ${comp}`;
}

export const ResultTable: React.FC<ResultTableProps> = ({
  items,
  selectedCompareId,
  onSelectCompare,
  onDownload,
  onCancel,
  onRetry,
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
    <div className="animate-enter hidden overflow-x-auto rounded-2xl border border-border bg-surface shadow-[0_1px_2px_rgba(15,23,42,0.04)] md:block">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="border-b border-border bg-canvas/70 text-xs font-medium text-muted">
            <th className="px-4 lg:px-5 py-3 font-medium">File</th>
            <th className="px-2.5 lg:px-3 py-3 text-right font-medium">Sebelum</th>
            <th className="px-2.5 lg:px-3 py-3 text-right font-medium">Sesudah</th>
            <th className="px-2.5 lg:px-3 py-3 text-right font-medium">Hemat</th>
            <th className="px-2.5 lg:px-3 py-3 font-medium">Status</th>
            <th className="px-4 lg:px-5 py-3 text-right font-medium">
              <span className="sr-only">Aksi</span>
            </th>
          </tr>
        </thead>

        <tbody className="divide-y divide-border">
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
                className={`transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent ${
                  isCompleted ? 'cursor-pointer hover:bg-subtle/60' : ''
                } ${isSelected ? 'bg-accent-soft/60' : ''}`}
              >
                <td className="px-4 lg:px-5 py-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.compressedUrl || item.originalUrl}
                      alt={item.name}
                      className="h-10 w-10 shrink-0 rounded-lg border border-border bg-subtle object-cover"
                    />
                    <div className="min-w-0">
                      <p className="max-w-[140px] lg:max-w-[220px] truncate text-sm font-semibold text-ink">
                        {item.name}
                      </p>
                      <p className="font-mono text-[11px] tabular-nums text-muted">
                        {formatDimensions(item)}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="px-2.5 lg:px-3 py-3 text-right font-mono text-xs tabular-nums text-muted whitespace-nowrap">
                  {formatBytes(item.originalSize)}
                </td>

                <td className="px-2.5 lg:px-3 py-3 text-right font-mono text-xs font-medium tabular-nums text-ink whitespace-nowrap">
                  {item.compressedSize !== null ? formatBytes(item.compressedSize) : '—'}
                </td>

                <td className="px-2.5 lg:px-3 py-3 text-right font-mono text-xs font-semibold tabular-nums text-success whitespace-nowrap">
                  {item.compressedSize !== null
                    ? formatSavedPercent(item.originalSize, item.compressedSize)
                    : '—'}
                </td>

                <td className="px-2.5 lg:px-3 py-3 text-xs whitespace-nowrap">
                  {item.status === 'done' && (
                    <span className="inline-flex items-center gap-1.5 font-medium text-success whitespace-nowrap">
                      <svg
                        className="h-3.5 w-3.5 shrink-0"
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
                    <span className="inline-flex items-center gap-1.5 font-medium text-muted whitespace-nowrap">
                      <svg
                        className="h-3.5 w-3.5 shrink-0"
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
                      <div className="h-1.5 w-14 lg:w-16 overflow-hidden rounded-full bg-subtle">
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
                    <span className="font-medium text-muted">Antrian</span>
                  )}
                  {item.status === 'failed' && (
                    <span className="font-medium text-danger" title={item.error}>
                      {item.error === 'Dibatalkan' ? 'Dibatalkan' : 'Gagal'}
                    </span>
                  )}
                </td>

                <td
                  className="px-4 lg:px-5 py-3 text-right"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="inline-flex items-center gap-1.5">
                    {isCompleted && (
                      <button
                        type="button"
                        onClick={() => onDownload(item)}
                        className="rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-ink transition-[transform,background-color] duration-150 hover:bg-subtle active:scale-[0.97] whitespace-nowrap"
                      >
                        Unduh
                      </button>
                    )}
                    {(item.status === 'processing' || item.status === 'queued') && (
                      <button
                        type="button"
                        onClick={() => onCancel(item.id)}
                        className="rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-ink transition-[transform,background-color] duration-150 hover:bg-subtle active:scale-[0.97] whitespace-nowrap"
                      >
                        Batal
                      </button>
                    )}
                    {item.status === 'failed' && (
                      <button
                        type="button"
                        onClick={() => onRetry(item.id)}
                        className="rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-accent transition-[transform,background-color] duration-150 hover:bg-accent-soft active:scale-[0.97] whitespace-nowrap"
                      >
                        Ulangi
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onRemove(item.id)}
                      aria-label={`Hapus ${item.name}`}
                      className="rounded-lg p-1.5 text-muted transition-colors hover:bg-subtle hover:text-ink"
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
                </td>
              </tr>
            );
          })}
        </tbody>

        <tfoot>
          <tr className="border-t border-border bg-canvas/70 text-xs font-semibold text-ink">
            <td className="px-5 py-3">
              Total · {completed.length} dari {items.length} selesai
            </td>
            <td className="px-3 py-3 text-right font-mono tabular-nums text-muted">
              {formatBytes(totalOriginal)}
            </td>
            <td className="px-3 py-3 text-right font-mono tabular-nums">
              {formatBytes(totalCompressed)}
            </td>
            <td className="px-3 py-3 text-right font-mono tabular-nums text-success">
              {totalSavedPercent}
            </td>
            <td colSpan={2} />
          </tr>
        </tfoot>
      </table>
    </div>
  );
};
