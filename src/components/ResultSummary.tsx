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
  const activeCount = items.filter(
    (item) => item.status === 'queued' || item.status === 'processing'
  ).length;

  const totalOriginal = completed.reduce((acc, item) => acc + item.originalSize, 0);
  const totalCompressed = completed.reduce((acc, item) => acc + (item.compressedSize ?? 0), 0);
  const savedBytes = Math.max(0, totalOriginal - totalCompressed);
  const savedPercent =
    completed.length > 0 ? formatSavedPercent(totalOriginal, totalCompressed) : '0%';

  const afterRatio =
    totalOriginal > 0 ? Math.min(100, Math.max(2, (totalCompressed / totalOriginal) * 100)) : 0;

  return (
    <section
      aria-label="Ringkasan hasil kompresi"
      className="rounded-2xl border border-border bg-surface p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
    >
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:divide-x sm:divide-border">
        <div className="sm:pr-4">
          <p className="text-xs font-medium text-muted">
            Total dihemat · {completed.length}/{items.length} foto
          </p>
          <div className="mt-1.5 flex items-baseline gap-2.5">
            <span className="font-mono text-2xl font-bold tracking-tight tabular-nums text-ink sm:text-3xl">
              {formatBytes(savedBytes)}
            </span>
            <span className="font-mono text-base font-semibold tabular-nums text-success">
              {savedPercent}
            </span>
          </div>
          {activeCount > 0 && (
            <p className="mt-1 text-xs text-muted">
              Memproses {activeCount} foto lagi...
            </p>
          )}
        </div>

        <div className="sm:px-6">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-muted">Ukuran awal</span>
            <span className="font-mono font-semibold tabular-nums text-ink">
              {formatBytes(totalOriginal)}
            </span>
          </div>
          <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-subtle">
            <div
              className="h-full rounded-full bg-slate-300 transition-all duration-300"
              style={{ width: completed.length > 0 ? '100%' : '0%' }}
            />
          </div>
          <p className="mt-1.5 text-[11px] text-muted">Total ukuran file asli</p>
        </div>

        <div className="sm:pl-6">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-muted">Ukuran akhir</span>
            <span className="font-mono font-semibold tabular-nums text-accent">
              {formatBytes(totalCompressed)}
            </span>
          </div>
          <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-subtle">
            <div
              className="h-full rounded-full bg-accent transition-all duration-300"
              style={{ width: completed.length > 0 ? `${afterRatio}%` : '0%' }}
            />
          </div>
          <p className="mt-1.5 text-[11px] text-muted">Siap diunduh atau dikemas ZIP</p>
        </div>
      </div>
    </section>
  );
};
