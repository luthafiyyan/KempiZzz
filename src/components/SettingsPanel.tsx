import React, { useEffect, useId, useState } from 'react';
import { DEFAULT_SETTINGS } from '../hooks/useSettings';
import type { CompressionSettings, MaxWidthOption, OutputFormat } from '../types';
import { Segmented, type SegmentedOption } from './Segmented';

interface SettingsPanelProps {
  settings: CompressionSettings;
  onUpdate: (patch: Partial<CompressionSettings>) => void;
  onReset: () => void;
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
  onReset,
  hasPngInSameFormat,
}) => {
  const qualitySliderId = useId();
  const targetSizeInputId = useId();
  const [targetInput, setTargetInput] = useState<string>(
    settings.targetSizeKB !== null ? String(settings.targetSizeKB) : ''
  );

  useEffect(() => {
    setTargetInput(settings.targetSizeKB !== null ? String(settings.targetSizeKB) : '');
  }, [settings.targetSizeKB]);

  const isDefault =
    settings.quality === DEFAULT_SETTINGS.quality &&
    settings.maxWidth === DEFAULT_SETTINGS.maxWidth &&
    settings.format === DEFAULT_SETTINGS.format &&
    settings.targetSizeKB === DEFAULT_SETTINGS.targetSizeKB;

  const qualityPercent = ((settings.quality - 10) / 90) * 100;

  const handleTargetChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    setTargetInput(raw);
    const trimmed = raw.trim();
    if (trimmed === '') {
      onUpdate({ targetSizeKB: null });
      return;
    }
    const parsed = Number(trimmed);
    if (Number.isFinite(parsed) && parsed > 0) {
      onUpdate({ targetSizeKB: Math.round(parsed) });
    }
  };

  const handleTargetBlur = () => {
    setTargetInput(settings.targetSizeKB !== null ? String(settings.targetSizeKB) : '');
  };

  return (
    <aside
      aria-label="Pengaturan Kompresi"
      className="overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
    >
      <div className="flex items-center justify-between border-b border-border px-4 sm:px-5 py-3.5 sm:py-4">
        <h2 className="text-sm font-semibold text-ink">Pengaturan Kompresi</h2>
        <button
          type="button"
          onClick={onReset}
          disabled={isDefault}
          className="text-xs font-medium text-muted transition-colors hover:text-ink disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
        >
          Reset
        </button>
      </div>

      {/* Responsive 2x2 grid on tablet (md), 1-col stack on mobile and lg desktop sidebar */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-px bg-border">
        {/* Kualitas */}
        <div className="bg-surface p-4 sm:p-5">
          <div className="mb-2.5 flex items-center justify-between">
            <label htmlFor={qualitySliderId} className="text-xs font-semibold text-ink">
              Kualitas gambar
            </label>
            <span className="font-mono text-xs font-semibold tabular-nums text-accent">
              {settings.targetSizeKB !== null ? 'Otomatis' : `${settings.quality}%`}
            </span>
          </div>
          <input
            id={qualitySliderId}
            type="range"
            min={10}
            max={100}
            step={1}
            disabled={settings.targetSizeKB !== null}
            value={settings.quality}
            onChange={(e) => onUpdate({ quality: Number(e.target.value) })}
            className={`studio-slider ${
              settings.targetSizeKB !== null ? 'cursor-not-allowed opacity-45' : ''
            }`}
            style={{
              background: `linear-gradient(to right, #2563EB 0%, #2563EB ${qualityPercent}%, #E2E8F0 ${qualityPercent}%, #E2E8F0 100%)`,
            }}
          />
          <div className="mt-2 flex justify-between text-[11px] text-muted">
            <span>Ukuran kecil</span>
            <span>Detail tajam</span>
          </div>
          {settings.targetSizeKB !== null && (
            <p className="mt-2 text-[11px] text-muted">
              Mode target aktif: kualitas dioptimalkan otomatis agar tidak melebihi{' '}
              <span className="font-mono font-medium text-ink">{settings.targetSizeKB} KB</span>.
            </p>
          )}
        </div>

        {/* Sisi terpanjang maksimal */}
        <div className="bg-surface p-4 sm:p-5">
          <div className="mb-2.5 flex items-center justify-between">
            <p className="text-xs font-semibold text-ink">Sisi terpanjang</p>
            <span className="font-mono text-[11px] text-muted">
              {settings.maxWidth === 'original' ? 'Asli' : `Maks. ${settings.maxWidth} px`}
            </span>
          </div>
          <Segmented
            ariaLabel="Batas sisi terpanjang gambar"
            options={MAX_WIDTH_OPTIONS}
            value={settings.maxWidth}
            onChange={(maxWidth) => onUpdate({ maxWidth })}
          />
        </div>

        {/* Format hasil */}
        <div className="bg-surface p-4 sm:p-5">
          <p className="mb-2.5 text-xs font-semibold text-ink">Format keluaran</p>
          <Segmented
            ariaLabel="Format hasil kompresi"
            options={FORMAT_OPTIONS}
            value={settings.format}
            onChange={(format) => onUpdate({ format })}
          />
          {hasPngInSameFormat && (
            <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 rounded-lg bg-amber-50 px-3 py-2.5 text-xs text-amber-900">
              <div className="flex items-start gap-2">
                <svg
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-warning"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 8v5M12 16.5h.01" strokeLinecap="round" />
                </svg>
                <span className="leading-snug">
                  File PNG sulit dikompres tanpa ubah format.
                </span>
              </div>
              <button
                type="button"
                onClick={() => onUpdate({ format: 'image/webp' })}
                className="self-start sm:self-center font-semibold text-amber-800 underline underline-offset-2 hover:text-amber-950 whitespace-nowrap shrink-0"
              >
                Pakai WebP
              </button>
            </div>
          )}
        </div>

        {/* Target ukuran */}
        <div className="bg-surface p-4 sm:p-5">
          <div className="mb-1.5 flex items-center justify-between">
            <label htmlFor={targetSizeInputId} className="text-xs font-semibold text-ink">
              Batas ukuran target
            </label>
            <span className="text-[11px] text-muted">Opsional (KB)</span>
          </div>
          <div className="relative flex items-center">
            <input
              id={targetSizeInputId}
              type="number"
              inputMode="numeric"
              pattern="[0-9]*"
              min={1}
              step={10}
              placeholder="Contoh: 250"
              value={targetInput}
              onChange={handleTargetChange}
              onBlur={handleTargetBlur}
              className="w-full rounded-lg border border-border bg-canvas px-3 py-2.5 sm:py-2 pr-16 font-mono text-base sm:text-xs text-ink placeholder:font-sans placeholder:text-sm sm:placeholder:text-xs placeholder:text-muted/70 focus:border-accent focus:bg-surface focus:outline-none focus:ring-2 focus:ring-accent/15"
            />
            {targetInput !== '' && (
              <button
                type="button"
                onClick={() => {
                  setTargetInput('');
                  onUpdate({ targetSizeKB: null });
                }}
                aria-label="Hapus target ukuran"
                className="absolute right-2 min-h-[32px] rounded px-2.5 py-1 text-xs sm:text-[11px] font-medium text-muted hover:bg-subtle hover:text-ink"
              >
                Hapus
              </button>
            )}
          </div>
          <p className="mt-1.5 text-[11px] text-muted">
            Kosongkan untuk mengikuti slider kualitas.
          </p>
        </div>
      </div>

      <div className="border-t border-border bg-canvas/60 px-4 sm:px-5 py-3">
        <p className="text-[11px] text-muted">
          Perubahan pengaturan otomatis memproses ulang antrian foto.
        </p>
      </div>
    </aside>
  );
};
