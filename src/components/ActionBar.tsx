import React, { useState } from 'react';
import type { PhotoItem } from '../types';
import { buildZip } from '../utils/buildZip';
import { formatBytes } from '../utils/formatBytes';

interface ActionBarProps {
  items: PhotoItem[];
  onClearAll: () => void;
  onAddMore: () => void;
}

export const ActionBar: React.FC<ActionBarProps> = ({ items, onClearAll, onAddMore }) => {
  const [isZipping, setIsZipping] = useState(false);

  const downloadable = items.filter(
    (item) =>
      (item.status === 'done' || item.status === 'optimal') &&
      item.compressedBlob !== null
  );

  const totalZipBytes = downloadable.reduce(
    (acc, item) => acc + (item.compressedSize ?? 0),
    0
  );

  const handleDownloadAll = async () => {
    if (downloadable.length === 0 || isZipping) return;
    setIsZipping(true);
    try {
      const zipBlob = await buildZip(downloadable);
      const url = URL.createObjectURL(zipBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'kempizzz-hasil.zip';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } finally {
      setIsZipping(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          disabled={downloadable.length === 0 || isZipping}
          onClick={handleDownloadAll}
          className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap"
        >
          <svg
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M12 4v12m0 0-4-4m4 4 4-4M4 18v1a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-1" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>
            {isZipping
              ? 'Menyiapkan arsip ZIP…'
              : `Unduh Semua ZIP (${formatBytes(totalZipBytes)})`}
          </span>
        </button>

        <button
          type="button"
          onClick={onAddMore}
          className="rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-subtle whitespace-nowrap"
        >
          Tambah Foto
        </button>
      </div>

      <button
        type="button"
        onClick={onClearAll}
        className="text-xs font-medium text-muted transition-colors hover:text-danger whitespace-nowrap"
      >
        Hapus semua antrian
      </button>
    </div>
  );
};
