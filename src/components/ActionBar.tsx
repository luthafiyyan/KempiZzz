import React, { useState } from 'react';
import type { PhotoItem } from '../types';
import { buildZip } from '../utils/buildZip';
import { formatBytes } from '../utils/formatBytes';

interface ActionBarProps {
  items: PhotoItem[];
  onClearAll: () => void;
}

export const ActionBar: React.FC<ActionBarProps> = ({ items, onClearAll }) => {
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
      a.download = 'kempizzzin-hasil.zip';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } finally {
      setIsZipping(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
      <button
        type="button"
        disabled={downloadable.length === 0 || isZipping}
        onClick={handleDownloadAll}
        className="border border-ink bg-ink px-5 py-2.5 text-sm font-semibold text-surface transition-colors hover:bg-ink/90 disabled:cursor-not-allowed disabled:opacity-40"
      >
        {isZipping
          ? 'Menyiapkan ZIP…'
          : `Unduh semua · ZIP ${formatBytes(totalZipBytes)}`}
      </button>

      <button
        type="button"
        onClick={onClearAll}
        className="text-xs font-medium text-muted underline underline-offset-4 transition-colors hover:text-ink"
      >
        Hapus semua
      </button>
    </div>
  );
};
