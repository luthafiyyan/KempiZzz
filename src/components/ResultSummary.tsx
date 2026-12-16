import React from 'react';
import type { PhotoItem } from '../types';
import { formatBytes, formatSavedPercent } from '../utils/formatBytes';

interface ResultSummaryProps {
  items: PhotoItem[];
}

export const ResultSummary: React.FC<ResultSummaryProps> = ({ items }) => {
  const completed = items.filter(
    (item) => (item.status === 'done' || item.status === 'optimal') && item.compressedSize !== null
  );

  const totalOriginal = completed.reduce((acc, item) => acc + item.originalSize, 0);
  const totalCompressed = completed.reduce((acc, item) => acc + (item.compressedSize ?? 0), 0);
  const savedBytes = Math.max(0, totalOriginal - totalCompressed);
  const savedPercent =
    completed.length > 0 ? formatSavedPercent(totalOriginal, totalCompressed) : '0%';

  const afterRatio =
    totalOriginal > 0 ? Math.min(100, Math.max(2, (totalCompressed / totalOriginal) * 100)) : 0;

  return (
    <section
      aria-label="Ringkasan total hemat"
      className="border border-ink bg-surface p-4 sm:p-5"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-8">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
            TOTAL HEMAT · {completed.length} FOTO SELESAI
          </p>
          <div className="mt-1 flex items-baseline gap-2.5">
            <span className="text-3xl font-bold tracking-tight tabular-nums text-ink sm:text-4xl">
              {formatBytes(savedBytes)}
            </span>
            <span className="font-mono text-lg font-semibold tabular-nums text-accent-text">
              {savedPercent}
            </span>
          </div>
        </div>

        <div className="space-y-3">
          <div>
            <div className="mb-1 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-muted">
              <span>SEBELUM</span>
              <span className="tabular-nums text-ink">{formatBytes(totalOriginal)}</span>
            </div>
            <div className="h-3 w-full bg-paper">
              <div
                className="h-full bg-bar-neutral transition-all duration-300"
                style={{ width: completed.length > 0 ? '100%' : '0%' }}
              />
            </div>
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-muted">
              <span>SESUDAH</span>
              <span className="tabular-nums text-ink">{formatBytes(totalCompressed)}</span>
            </div>
            <div className="h-3 w-full bg-paper">
              <div
                className="h-full bg-accent transition-all duration-300"
                style={{ width: completed.length > 0 ? `${afterRatio}%` : '0%' }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
