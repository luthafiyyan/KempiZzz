import React from 'react';
import { CompressionSettings, OutputFormat } from '../types';
import { IconSliders, IconPlay, IconDownload, IconRotateCcw, IconX } from './Icons';

interface SettingsPanelProps {
  settings: CompressionSettings;
  onChange: (newSettings: CompressionSettings) => void;
  hasPngFiles: boolean;
  disabled?: boolean;
  fileCount?: number;
  isProcessing?: boolean;
  isZipping?: boolean;
  hasFinishedItems?: boolean;
  canStart?: boolean;
  onStartCompress?: () => void;
  onCancelCompress?: () => void;
  onDownloadZip?: () => void;
}

export const SettingsPanel: React.FC<SettingsPanelProps> = ({
  settings,
  onChange,
  hasPngFiles,
  disabled = false,
  fileCount = 0,
  isProcessing = false,
  isZipping = false,
  hasFinishedItems = false,
  canStart = false,
  onStartCompress,
  onCancelCompress,
  onDownloadZip,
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
    <div className="swiss-card p-4 sm:p-5 space-y-4">
      {/* Panel Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#e4e4e1] dark:border-[#282a2e]">
        <div className="flex items-center gap-2">
          <IconSliders size={16} className="text-[#0052ff] dark:text-[#3b82f6]" />
          <h2 className="text-sm font-semibold tracking-tight text-[#111214] dark:text-[#f4f4f6]">
            Parameter Kompresi
          </h2>
        </div>
        <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#f2f2f0] dark:bg-[#202124] text-[#585a5e] dark:text-[#96989e] border border-[#e4e4e1] dark:border-[#282a2e]">
          Preset Global
        </span>
      </div>

      <div className="space-y-4">
        {/* Mode Switcher Segmented Control */}
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-[#585a5e] dark:text-[#96989e] block">
            Mode Optimasi
          </label>
          <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#f2f2f0] dark:bg-[#202124] rounded-lg border border-[#e4e4e1] dark:border-[#282a2e]">
            <button
              type="button"
              disabled={disabled}
              onClick={() => updateSetting('mode', 'target')}
              className={`min-h-[42px] py-2 px-3 text-xs font-semibold rounded-md transition-all ${
                settings.mode === 'target'
                  ? 'bg-white dark:bg-[#18191c] text-[#111214] dark:text-[#f4f4f6] shadow-xs border border-[#e4e4e1] dark:border-[#282a2e]'
                  : 'text-[#585a5e] dark:text-[#96989e] hover:text-[#111214] dark:hover:text-[#f4f4f6]'
              }`}
            >
              Batas Ukuran File
            </button>

            <button
              type="button"
              disabled={disabled}
              onClick={() => updateSetting('mode', 'manual')}
              className={`min-h-[42px] py-2 px-3 text-xs font-semibold rounded-md transition-all ${
                settings.mode === 'manual'
                  ? 'bg-white dark:bg-[#18191c] text-[#111214] dark:text-[#f4f4f6] shadow-xs border border-[#e4e4e1] dark:border-[#282a2e]'
                  : 'text-[#585a5e] dark:text-[#96989e] hover:text-[#111214] dark:hover:text-[#f4f4f6]'
              }`}
            >
              Kualitas Manual (%)
            </button>
          </div>
        </div>

        {/* Mode Target Controls */}
        {settings.mode === 'target' ? (
          <div className="p-3.5 rounded-lg border border-[#e4e4e1] dark:border-[#282a2e] bg-[#f9f9f8] dark:bg-[#101113]/60 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#585a5e] dark:text-[#96989e]">Target maksimal per file:</span>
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
                aria-label="Nilai target ukuran file"
                className="w-full min-h-[40px] px-3 py-2 text-xs font-mono rounded-md border border-[#e4e4e1] dark:border-[#282a2e] bg-white dark:bg-[#18191c] text-[#111214] dark:text-[#f4f4f6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052ff]"
              />

              <select
                disabled={disabled}
                value={settings.targetSizeUnit}
                onChange={(e) => updateSetting('targetSizeUnit', e.target.value as 'KB' | 'MB')}
                aria-label="Satuan target ukuran file"
                className="min-h-[40px] px-3 py-2 text-xs font-mono rounded-md border border-[#e4e4e1] dark:border-[#282a2e] bg-white dark:bg-[#18191c] text-[#111214] dark:text-[#f4f4f6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052ff]"
              >
                <option value="KB">KB</option>
                <option value="MB">MB</option>
              </select>
            </div>

            {/* Presets with accessible tap targets (>= 40px touch affordance) */}
            <div className="space-y-1.5 pt-1">
              <span className="text-[11px] font-mono text-[#8a8d94] dark:text-[#63656c] block">
                Preset cepat:
              </span>
              <div className="flex flex-wrap items-center gap-2">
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
                      className={`min-h-[40px] px-3 py-2 text-xs font-mono rounded-md transition-colors ${
                        isActive
                          ? 'bg-[#111214] text-white dark:bg-white dark:text-[#111214] font-semibold'
                          : 'border border-[#e4e4e1] dark:border-[#282a2e] bg-white dark:bg-[#18191c] text-[#585a5e] dark:text-[#96989e] hover:border-[#111214] dark:hover:border-white'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          /* Mode Manual Quality Controls */
          <div className="p-3.5 rounded-lg border border-[#e4e4e1] dark:border-[#282a2e] bg-[#f9f9f8] dark:bg-[#101113]/60 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#585a5e] dark:text-[#96989e]">Rasio kualitas kompresi:</span>
              <span className="font-mono font-semibold text-[#0052ff] dark:text-[#3b82f6]">
                {Math.round(settings.manualQuality * 100)}%
              </span>
            </div>

            <div className="py-1">
              <input
                type="range"
                min="0.1"
                max="1.0"
                step="0.05"
                disabled={disabled}
                value={settings.manualQuality}
                onChange={(e) => updateSetting('manualQuality', parseFloat(e.target.value))}
                aria-label="Geser persentase kualitas gambar"
              />
            </div>

            <div className="flex justify-between text-[11px] font-mono text-[#585a5e] dark:text-[#96989e]">
              <span>10% (Hemat)</span>
              <span>75% (Rekomendasi)</span>
              <span>100% (Maksimal)</span>
            </div>
          </div>
        )}

        {/* Output Format Selection */}
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-[#585a5e] dark:text-[#96989e] block">
            Format Output
          </label>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { id: 'original' as OutputFormat, label: 'ASLI', desc: 'Format sumber' },
              { id: 'image/jpeg' as OutputFormat, label: 'JPEG', desc: 'Universal' },
              { id: 'image/webp' as OutputFormat, label: 'WEBP', desc: 'Paling hemat' },
            ].map((fmt) => {
              const isSelected = settings.outputFormat === fmt.id;
              return (
                <button
                  key={fmt.id}
                  type="button"
                  disabled={disabled}
                  onClick={() => updateSetting('outputFormat', fmt.id)}
                  className={`min-h-[52px] p-2 rounded-lg border text-left transition-all ${
                    isSelected
                      ? 'border-[#0052ff] bg-[#edf2ff] dark:bg-[#142038] dark:border-[#3b82f6] ring-1 ring-[#0052ff]'
                      : 'border-[#e4e4e1] dark:border-[#282a2e] bg-white dark:bg-[#18191c] hover:border-[#585a5e] dark:hover:border-[#96989e]'
                  }`}
                >
                  <div className="text-xs font-mono font-bold text-[#111214] dark:text-[#f4f4f6]">
                    {fmt.label}
                  </div>
                  <div className="text-[10px] text-[#585a5e] dark:text-[#96989e] truncate mt-0.5">
                    {fmt.desc}
                  </div>
                </button>
              );
            })}
          </div>

          {/* PNG Notice Tip */}
          {showPngTip && (
            <div className="p-3 rounded-lg border border-amber-300 dark:border-amber-800/80 bg-amber-50 dark:bg-amber-950/20 text-amber-900 dark:text-amber-200 text-xs space-y-1">
              <span className="font-semibold block">Catatan Format PNG:</span>
              <p className="text-[11px] leading-relaxed">
                PNG bersifat lossless. Untuk mengompres ukuran file secara maksimal, disarankan memilih format{' '}
                <button
                  type="button"
                  onClick={() => updateSetting('outputFormat', 'image/webp')}
                  className="font-bold underline hover:opacity-80"
                >
                  WebP
                </button>{' '}
                atau{' '}
                <button
                  type="button"
                  onClick={() => updateSetting('outputFormat', 'image/jpeg')}
                  className="font-bold underline hover:opacity-80"
                >
                  JPEG
                </button>
                .
              </p>
            </div>
          )}
        </div>

        {/* Collapsible Advanced Technical Settings */}
        <details className="group rounded-lg border border-[#e4e4e1] dark:border-[#282a2e] overflow-hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between p-3 select-none text-xs font-semibold text-[#111214] dark:text-[#f4f4f6] hover:bg-[#f2f2f0] dark:hover:bg-[#202124] transition-colors">
            <span>Opsi Lanjutan</span>
            <span className="text-[#8a8d94] dark:text-[#63656c] group-open:rotate-180 transition-transform text-[10px]">
              ▼
            </span>
          </summary>

          <div className="p-3.5 border-t border-[#e4e4e1] dark:border-[#282a2e] space-y-3.5 bg-[#f9f9f8] dark:bg-[#101113]/50">
            {/* Dimension Constraints */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-xs font-medium text-[#111214] dark:text-[#f4f4f6]">
                <input
                  type="checkbox"
                  disabled={disabled}
                  checked={settings.enableResize}
                  onChange={(e) => updateSetting('enableResize', e.target.checked)}
                  className="rounded border-[#e4e4e1] dark:border-[#282a2e] text-[#0052ff] focus:ring-[#0052ff]"
                />
                <span>Batasi Lebar Resolusi Maksimal</span>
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
                      aria-label="Lebar maksimal resolusi gambar dalam piksel"
                      className="w-full min-h-[36px] px-2.5 py-1.5 text-xs font-mono rounded border border-[#e4e4e1] dark:border-[#282a2e] bg-white dark:bg-[#18191c] text-[#111214] dark:text-[#f4f4f6]"
                    />
                    <span className="text-xs font-mono text-[#585a5e] dark:text-[#96989e]">px</span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {widthPresets.map((w) => (
                      <button
                        key={w}
                        type="button"
                        disabled={disabled}
                        onClick={() => updateSetting('maxWidth', w)}
                        className={`min-h-[38px] px-3 py-1.5 text-xs font-mono rounded-md border transition-colors ${
                          settings.maxWidth === w
                            ? 'bg-[#111214] text-white dark:bg-white dark:text-[#111214] border-transparent font-semibold'
                            : 'border-[#e4e4e1] dark:border-[#282a2e] bg-white dark:bg-[#18191c] text-[#585a5e] dark:text-[#96989e]'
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
            <div className="space-y-1.5 pt-2 border-t border-[#e4e4e1] dark:border-[#282a2e]">
              <label className="text-xs font-medium text-[#111214] dark:text-[#f4f4f6] block">
                Pola Penamaan File Hasil
              </label>
              <input
                type="text"
                disabled={disabled}
                value={settings.filenamePattern}
                onChange={(e) => updateSetting('filenamePattern', e.target.value)}
                placeholder="{name}_kempiZzz"
                aria-label="Pola nama file hasil kompresi"
                className="w-full min-h-[36px] px-2.5 py-1.5 text-xs font-mono rounded border border-[#e4e4e1] dark:border-[#282a2e] bg-white dark:bg-[#18191c] text-[#111214] dark:text-[#f4f4f6]"
              />
              <span className="text-[11px] text-[#585a5e] dark:text-[#96989e] font-mono block">
                Gunakan <code className="text-[#0052ff] dark:text-[#3b82f6]">{'{name}'}</code> untuk nama file asli
              </span>
            </div>

            {/* Preserve EXIF */}
            <div className="pt-2 border-t border-[#e4e4e1] dark:border-[#282a2e] space-y-1">
              <label className="flex items-center gap-2 text-xs font-medium text-[#111214] dark:text-[#f4f4f6]">
                <input
                  type="checkbox"
                  disabled={disabled}
                  checked={settings.preserveExif}
                  onChange={(e) => updateSetting('preserveExif', e.target.checked)}
                  className="rounded border-[#e4e4e1] dark:border-[#282a2e] text-[#0052ff] focus:ring-[#0052ff]"
                />
                <span>Pertahankan Metadata EXIF (Kamera, Lokasi)</span>
              </label>
              <span className="text-[11px] text-[#585a5e] dark:text-[#96989e] block pl-6">
                Dinonaktifkan secara bawaan demi privasi data
              </span>
              {settings.preserveExif && (
                <span className="text-[11px] text-amber-600 dark:text-amber-400 block pl-6 leading-relaxed">
                  Perhatian: Opsi ini menyertakan koordinat GPS lokasi pemotretan pada berkas JPEG hasil.
                </span>
              )}
            </div>
          </div>
        </details>

        {/* Action Panel or Empty-State Guidance (Sticky Sidebar Integration) */}
        <div className="pt-3 border-t border-[#e4e4e1] dark:border-[#282a2e]">
          {fileCount === 0 ? (
            <div className="p-3.5 rounded-lg border border-dashed border-[#e4e4e1] dark:border-[#282a2e] bg-[#f9f9f8] dark:bg-[#101113]/40 text-center space-y-1.5">
              <span className="text-xs font-semibold text-[#111214] dark:text-[#f4f4f6] block">
                Siap Mengompresi
              </span>
              <p className="text-[11px] text-[#585a5e] dark:text-[#96989e] leading-relaxed">
                Tarik gambar ke area antrean atau tempel via{' '}
                <kbd className="px-1 py-0.5 font-mono text-[10px] rounded bg-[#f2f2f0] dark:bg-[#202124] border border-[#e4e4e1] dark:border-[#282a2e] text-[#111214] dark:text-[#f4f4f6]">
                  Ctrl+V
                </kbd>{' '}
                untuk mulai memproses.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {isProcessing ? (
                <button
                  type="button"
                  onClick={onCancelCompress}
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-red-300 dark:border-red-800 bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-400 text-xs font-semibold hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors"
                >
                  <IconX size={16} strokeWidth={2.5} />
                  <span>Batalkan Proses</span>
                </button>
              ) : hasFinishedItems ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={isZipping}
                    onClick={onDownloadZip}
                    className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#0052ff] dark:bg-[#3b82f6] text-white text-xs font-bold hover:opacity-95 transition-opacity shadow-xs disabled:opacity-50"
                  >
                    <IconDownload size={15} />
                    <span>{isZipping ? 'Menyiapkan ZIP...' : 'Unduh ZIP'}</span>
                  </button>
                  {canStart && (
                    <button
                      type="button"
                      onClick={onStartCompress}
                      className="min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#e4e4e1] dark:border-[#282a2e] bg-white dark:bg-[#18191c] text-[#111214] dark:text-[#f4f4f6] text-xs font-semibold hover:bg-[#f2f2f0] dark:hover:bg-[#202124] transition-colors"
                      title="Kompres ulang antrean"
                    >
                      <IconRotateCcw size={14} />
                    </button>
                  )}
                </div>
              ) : (
                <button
                  type="button"
                  disabled={!canStart}
                  onClick={onStartCompress}
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold bg-[#111214] text-white dark:bg-white dark:text-[#111214] hover:opacity-90 transition-opacity shadow-xs"
                >
                  <IconPlay size={15} />
                  <span>Mulai Kompresi ({fileCount} File)</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
