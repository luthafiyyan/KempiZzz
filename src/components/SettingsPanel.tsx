import React from 'react';
import { CompressionSettings, OutputFormat } from '../types';
import { IconSliders } from './Icons';

interface SettingsPanelProps {
  settings: CompressionSettings;
  onChange: (newSettings: CompressionSettings) => void;
  hasPngFiles: boolean;
  disabled?: boolean;
}

export const SettingsPanel: React.FC<SettingsPanelProps> = ({
  settings,
  onChange,
  hasPngFiles,
  disabled = false,
}) => {
  const updateSetting = <K extends keyof CompressionSettings>(
    key: K,
    val: CompressionSettings[K]
  ) => {
    onChange({ ...settings, [key]: val });
  };

  const targetSizePresets = [
    { label: '100 KB', val: 100, unit: 'KB' as const },
    { label: '200 KB', val: 200, unit: 'KB' as const },
    { label: '500 KB', val: 500, unit: 'KB' as const },
    { label: '1 MB', val: 1, unit: 'MB' as const },
    { label: '2 MB', val: 2, unit: 'MB' as const },
  ];

  const widthPresets = [1080, 1280, 1920, 2560];
  const showPngTip = hasPngFiles && settings.outputFormat === 'original';

  return (
    <div className="swiss-card p-4 sm:p-5 space-y-5">
      {/* Panel Header */}
      <div className="flex items-center justify-between pb-3 border-b border-neutral-200 dark:border-neutral-800">
        <div className="flex items-center gap-2">
          <IconSliders size={16} className="text-[#0052ff] dark:text-[#3b82f6]" />
          <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-900 dark:text-neutral-100">
            PENGATURAN KOMPRESI
          </h2>
        </div>
        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-400">
          GLOBAL
        </span>
      </div>

      <div className="space-y-4">
        {/* Mode Switcher Segmented Control */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-mono uppercase text-neutral-500 dark:text-neutral-400 font-semibold block">
            Mode Optimasi
          </label>
          <div className="grid grid-cols-2 gap-1 p-1 bg-neutral-100 dark:bg-neutral-800/80 rounded-md">
            <button
              type="button"
              disabled={disabled}
              onClick={() => updateSetting('mode', 'target')}
              className={`py-1.5 px-3 text-xs font-medium rounded transition-all cursor-pointer ${
                settings.mode === 'target'
                  ? 'bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white shadow-2xs font-semibold'
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
              }`}
            >
              Target Ukuran File
            </button>

            <button
              type="button"
              disabled={disabled}
              onClick={() => updateSetting('mode', 'manual')}
              className={`py-1.5 px-3 text-xs font-medium rounded transition-all cursor-pointer ${
                settings.mode === 'manual'
                  ? 'bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white shadow-2xs font-semibold'
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
              }`}
            >
              Kualitas Manual (%)
            </button>
          </div>
        </div>

        {/* Mode Target Controls */}
        {settings.mode === 'target' ? (
          <div className="p-3.5 rounded-md border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/50 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-neutral-600 dark:text-neutral-400">Target batas per file:</span>
              <span className="font-mono font-semibold text-[#0052ff] dark:text-[#3b82f6]">
                {settings.targetSizeValue} {settings.targetSizeUnit}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="number"
                min="10"
                max={settings.targetSizeUnit === 'MB' ? 100 : 50000}
                step="10"
                disabled={disabled}
                value={settings.targetSizeValue}
                onChange={(e) =>
                  updateSetting('targetSizeValue', Math.max(1, Number(e.target.value) || 100))
                }
                className="w-full px-3 py-1.5 text-xs font-mono rounded border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052ff]"
              />

              <select
                disabled={disabled}
                value={settings.targetSizeUnit}
                onChange={(e) => updateSetting('targetSizeUnit', e.target.value as 'KB' | 'MB')}
                className="px-3 py-1.5 text-xs font-mono rounded border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052ff]"
              >
                <option value="KB">KB</option>
                <option value="MB">MB</option>
              </select>
            </div>

            {/* Presets */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="text-[11px] font-mono text-neutral-400 mr-1">Preset:</span>
              {targetSizePresets.map((preset) => {
                const isActive =
                  settings.targetSizeValue === preset.val && settings.targetSizeUnit === preset.unit;
                return (
                  <button
                    key={preset.label}
                    type="button"
                    disabled={disabled}
                    onClick={() => {
                      onChange({
                        ...settings,
                        targetSizeValue: preset.val,
                        targetSizeUnit: preset.unit,
                      });
                    }}
                    className={`px-2 py-0.5 text-[11px] font-mono rounded transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 font-semibold'
                        : 'border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 hover:border-neutral-400'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          /* Mode Manual Quality Controls */
          <div className="p-3.5 rounded-md border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/50 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-neutral-600 dark:text-neutral-400">Rasio kualitas:</span>
              <span className="font-mono font-semibold text-[#0052ff] dark:text-[#3b82f6]">
                {Math.round(settings.manualQuality * 100)}%
              </span>
            </div>

            <input
              type="range"
              min="0.1"
              max="1.0"
              step="0.05"
              disabled={disabled}
              value={settings.manualQuality}
              onChange={(e) => updateSetting('manualQuality', parseFloat(e.target.value))}
            />

            <div className="flex justify-between text-[10px] font-mono text-neutral-500">
              <span>10% (Ringkas)</span>
              <span>75% (Ideal)</span>
              <span>100% (Maksimal)</span>
            </div>
          </div>
        )}

        {/* Output Format Selection */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-mono uppercase text-neutral-500 dark:text-neutral-400 font-semibold block">
            Format Output
          </label>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { id: 'original' as OutputFormat, label: 'ASLI', desc: 'Sesuai file sumber' },
              { id: 'image/jpeg' as OutputFormat, label: 'JPEG', desc: 'Kompatibilitas universal' },
              { id: 'image/webp' as OutputFormat, label: 'WEBP', desc: 'Rasio paling efisien' },
            ].map((fmt) => {
              const isSelected = settings.outputFormat === fmt.id;
              return (
                <button
                  key={fmt.id}
                  type="button"
                  disabled={disabled}
                  onClick={() => updateSetting('outputFormat', fmt.id)}
                  className={`p-2.5 rounded-md border text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#0052ff] bg-blue-50/40 dark:bg-blue-950/30 dark:border-[#3b82f6] ring-1 ring-[#0052ff]'
                      : 'border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 hover:border-neutral-300 dark:hover:border-neutral-600'
                  }`}
                >
                  <div className="text-xs font-mono font-bold text-neutral-900 dark:text-white">
                    {fmt.label}
                  </div>
                  <div className="text-[10px] text-neutral-500 dark:text-neutral-400 truncate mt-0.5">
                    {fmt.desc}
                  </div>
                </button>
              );
            })}
          </div>

          {/* PNG Notice Tip */}
          {showPngTip && (
            <div className="p-2.5 rounded-md border border-amber-300 dark:border-amber-800/80 bg-amber-50 dark:bg-amber-950/30 text-amber-900 dark:text-amber-200 text-xs">
              <strong>Info PNG:</strong> Format PNG lossless tidak memakai slider kualitas. Rekomendasi: ubah ke{' '}
              <button
                type="button"
                onClick={() => updateSetting('outputFormat', 'image/webp')}
                className="font-semibold underline hover:opacity-80 cursor-pointer"
              >
                WebP
              </button>{' '}
              atau{' '}
              <button
                type="button"
                onClick={() => updateSetting('outputFormat', 'image/jpeg')}
                className="font-semibold underline hover:opacity-80 cursor-pointer"
              >
                JPEG
              </button>{' '}
              untuk kompresi drastis.
            </div>
          )}
        </div>

        {/* Collapsible Advanced Technical Settings */}
        <details className="group rounded-md border border-neutral-200 dark:border-neutral-800">
          <summary className="flex cursor-pointer list-none items-center justify-between p-3 select-none text-xs font-mono font-semibold text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800/50">
            <span>KONFIGURASI LANJUTAN</span>
            <span className="text-neutral-400 group-open:rotate-180 transition-transform">▼</span>
          </summary>

          <div className="p-3.5 border-t border-neutral-200 dark:border-neutral-800 space-y-3.5 bg-neutral-50/50 dark:bg-neutral-900/30">
            {/* Dimension Constraints */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-neutral-800 dark:text-neutral-200">
                <input
                  type="checkbox"
                  disabled={disabled}
                  checked={settings.enableResize}
                  onChange={(e) => updateSetting('enableResize', e.target.checked)}
                  className="rounded border-neutral-300 dark:border-neutral-700 text-[#0052ff] focus:ring-[#0052ff] cursor-pointer"
                />
                <span>Batasi Lebar Maksimal Resolusi</span>
              </label>

              {settings.enableResize && (
                <div className="pl-6 space-y-2">
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min="100"
                      max="8000"
                      step="50"
                      disabled={disabled}
                      value={settings.maxWidth}
                      onChange={(e) =>
                        updateSetting('maxWidth', Math.max(100, Number(e.target.value) || 1920))
                      }
                      className="w-full px-2.5 py-1 text-xs font-mono rounded border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white"
                    />
                    <span className="text-xs font-mono text-neutral-500">px</span>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {widthPresets.map((w) => (
                      <button
                        key={w}
                        type="button"
                        disabled={disabled}
                        onClick={() => updateSetting('maxWidth', w)}
                        className={`px-2 py-0.5 text-[10px] font-mono rounded border transition-colors cursor-pointer ${
                          settings.maxWidth === w
                            ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 border-transparent font-semibold'
                            : 'border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400'
                        }`}
                      >
                        {w}px
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Filename Pattern */}
            <div className="space-y-1.5 pt-2 border-t border-neutral-200 dark:border-neutral-800">
              <label className="text-xs font-mono text-neutral-700 dark:text-neutral-300 block">
                Pola Nama File Hasil
              </label>
              <input
                type="text"
                disabled={disabled}
                value={settings.filenamePattern}
                onChange={(e) => updateSetting('filenamePattern', e.target.value)}
                placeholder="{name}_kempiZzz"
                className="w-full px-2.5 py-1 text-xs font-mono rounded border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white"
              />
              <span className="text-[10px] text-neutral-400 font-mono block">
                Contoh: <code className="text-[#0052ff] dark:text-[#3b82f6]">{'{name}'}_kempizzz</code>
              </span>
            </div>

            {/* Preserve EXIF */}
            <div className="pt-2 border-t border-neutral-200 dark:border-neutral-800">
              <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-neutral-700 dark:text-neutral-300">
                <input
                  type="checkbox"
                  disabled={disabled}
                  checked={settings.preserveExif}
                  onChange={(e) => updateSetting('preserveExif', e.target.checked)}
                  className="rounded border-neutral-300 dark:border-neutral-700 text-[#0052ff] focus:ring-[#0052ff] cursor-pointer"
                />
                <span>Pertahankan Metadata EXIF (GPS, Kamera)</span>
              </label>
              <span className="text-[10px] text-neutral-400 block pl-6">
                Mati secara default demi privasi
              </span>
            </div>
          </div>
        </details>
      </div>
    </div>
  );
};
