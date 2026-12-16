import React, { useState } from 'react';
import type { PhotoItem } from '../types';
import { formatBytes } from '../utils/formatBytes';

interface CompareSliderProps {
  item: PhotoItem;
}

export const CompareSlider: React.FC<CompareSliderProps> = ({ item }) => {
  const [position, setPosition] = useState(50);

  if (!item.compressedUrl || item.compressedSize === null) {
    return null;
  }

  return (
    <section
      aria-label="Pembanding sebelum dan sesudah"
      className="border border-ink bg-surface"
    >
      <div className="border-b border-line-soft bg-head-bg px-4 py-2.5 font-mono text-[11px] uppercase tracking-wider text-muted">
        <span className="block truncate">PEMBANDING · {item.name.toUpperCase()}</span>
      </div>

      <div className="p-4">
        <div className="relative aspect-[4/3] w-full overflow-hidden border border-line-soft bg-paper select-none">
          {/* Gambar Sebelum */}
          <img
            src={item.originalUrl}
            alt={`Sebelum: ${item.name}`}
            className="absolute inset-0 h-full w-full object-contain"
            draggable={false}
          />

          {/* Gambar Sesudah (di-clip dengan clip-path) */}
          <img
            src={item.compressedUrl}
            alt={`Sesudah: ${item.name}`}
            className="absolute inset-0 h-full w-full object-contain"
            style={{ clipPath: `inset(0 0 0 ${position}%)` }}
            draggable={false}
          />

          {/* Garis pemisah vertikal */}
          <div
            className="pointer-events-none absolute inset-y-0 w-[1.5px] bg-ink"
            style={{ left: `${position}%` }}
            aria-hidden="true"
          />
        </div>

        <div className="mt-3">
          <input
            type="range"
            min={0}
            max={100}
            value={position}
            onChange={(e) => setPosition(Number(e.target.value))}
            aria-label="Geser untuk membandingkan foto sebelum dan sesudah kompres"
            className="kempi-slider"
          />
        </div>

        <div className="mt-2 flex items-center justify-between font-mono text-[11px] tabular-nums">
          <span className="text-muted">Sebelum · {formatBytes(item.originalSize)}</span>
          <span className="font-semibold text-accent-text">
            Sesudah · {formatBytes(item.compressedSize)}
          </span>
        </div>
      </div>
    </section>
  );
};
