import React from 'react';
import type { CompressionSettings, MaxWidthOption, OutputFormat } from '../types';
import { Segmented, type SegmentedOption } from './Segmented';

interface SettingsPanelProps {
  settings: CompressionSettings;
  onUpdate: (patch: Partial<CompressionSettings>) => void;
  hasPngInSameFormat: boolean;
}

const MAX_WIDTH_OPTIONS: SegmentedOption<MaxWidthOption>[] = [
  { label: 'Asli', value: 'original' },
  { label: '3840', value: 3840 },
  { label: '1920', value: 1920 },
  { label: '1280', value: 1280 },
  { label: '800', value: 800 },
];

const FORMAT_OPTIONS: SegmentedOption<OutputFormat>[] = [
  { label: 'Sama', value: 'same' },
  { label: 'JPEG', value: 'image/jpeg' },
  { label: 'WebP', value: 'image/webp' },
];

export const SettingsPanel: React.FC<SettingsPanelProps> = ({
  settings,
  onUpdate,
  hasPngInSameFormat,
}) => {
  const handleTargetChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.trim();
    if (raw === '') {
      onUpdate({ targetSizeKB: null });
      return;
    }
    const parsed = Number(raw);
    if (Number.isFinite(parsed) && parsed > 0) {
      onUpdate({ targetSizeKB: Math.round(parsed) });
    }
  };

  return (
    <aside className="border border-ink bg-surface">
      <div className="border-b border-line-soft bg-head-bg px-4 py-2.5 font-mono text-[11px] uppercase tracking-wider text-muted">
        02 — PENGATURAN
      </div>

      <div className="space-y-5 p-4">
        {/* Kualitas */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <label htmlFor="quality-slider" className="text-sm font-semibold text-ink">
              Kualitas
            </label>
            <span className="font-mono text-sm font-semibold tabular-nums text-ink">
              {settings.quality}%
            </span>
          </div>
          <input
            id="quality-slider"
            type="range"
            min={10}
            max={100}
            step={1}
            value={settings.quality}
            onChange={(e) => onUpdate({ quality: Number(e.target.value) })}
            className="kempi-slider"
          />
          <div className="mt-1.5 flex justify-between font-mono text-[11px] text-muted">
            <span>Lebih kecil</span>
            <span>Lebih tajam</span>
          </div>
        </div>

        <hr className="border-line-soft" />

        {/* Lebar maksimal */}
        <div>
          <p className="mb-2 text-sm font-semibold text-ink">Lebar maksimal</p>
          <Segmented
            ariaLabel="Lebar maksimal sisi terpanjang"
            options={MAX_WIDTH_OPTIONS}
            value={settings.maxWidth}
            onChange={(maxWidth) => onUpdate({ maxWidth })}
          />
        </div>

        <hr className="border-line-soft" />

        {/* Format hasil */}
        <div>
          <p className="mb-2 text-sm font-semibold text-ink">Format hasil</p>
          <Segmented
            ariaLabel="Format hasil kompresi"
            options={FORMAT_OPTIONS}
            value={settings.format}
            onChange={(format) => onUpdate({ format })}
          />
          {hasPngInSameFormat && (
            <p className="mt-2 font-mono text-[11px] text-accent-text">
              PNG sulit dikecilkan. Coba format WebP.
            </p>
          )}
        </div>

        <hr className="border-line-soft" />

        {/* Target ukuran */}
        <div>
          <label htmlFor="target-size-input" className="mb-1.5 block text-sm font-semibold text-ink">
            Target ukuran <span className="font-normal text-muted">(opsional, KB)</span>
          </label>
          <input
            id="target-size-input"
            type="number"
            min={1}
            step={10}
            placeholder="Kosong = ikut slider kualitas"
            value={settings.targetSizeKB ?? ''}
            onChange={handleTargetChange}
            className="w-full border border-line-soft bg-paper px-3 py-1.5 font-mono text-xs text-ink placeholder:text-muted/70 focus:border-ink focus:outline-none"
          />
        </div>
      </div>

      <div className="border-t border-line-soft px-4 py-2.5 font-mono text-[11px] text-muted">
        Ubah pengaturan: semua foto diproses ulang.
      </div>
    </aside>
  );
};
