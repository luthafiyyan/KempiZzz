import React from 'react';
import { CompressionSummary } from '../types';
import { formatBytes } from '../lib/formatBytes';
import { IconPlay, IconDownload, IconRotateCcw, IconX, IconCheck } from './Icons';

interface ResultSummaryProps {
  summary: CompressionSummary;
  isProcessing: boolean;
  isZipping: boolean;
  zipProgress: number;
  overallProgress: number; // 0 - 100
  onStartCompress: () => void;
  onCancelCompress: () => void;
  onDownloadZip: () => void;
  canStart: boolean;
  hasFinishedItems: boolean;
}

export const ResultSummary: React.FC<ResultSummaryProps> = ({
  summary,
  isProcessing,
  isZipping,
  zipProgress,
  overallProgress,
  onStartCompress,
  onCancelCompress,
  onDownloadZip,
  canStart,
  hasFinishedItems,
}) => {
  const resultRatio =
    summary.totalOriginalSize > 0 && hasFinishedItems
      ? Math.max(2, Math.min(100, Math.round((summary.totalResultSize / summary.totalOriginalSize) * 100)))
      : 100;

  return (
    <div className="swiss-card p-4 sm:p-5 space-y-4">
      {/* Telemetry Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#e4e4e1] dark:border-[#282a2e]">
        <div className="flex items-center gap-2.5">
          <h2 className="text-sm font-semibold tracking-tight text-[#111214] dark:text-[#f4f4f6]">
            Ringkasan Hasil
          </h2>
          <span className="text-[#8a8d94] dark:text-[#63656c] font-mono">/</span>
          <span className="text-xs font-mono text-[#585a5e] dark:text-[#96989e]">
            {summary.completedFiles} dari {summary.totalFiles} selesai
          </span>
        </div>

        {hasFinishedItems && summary.totalSavedPercentage > 0 && (
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-mono font-semibold bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60 w-fit">
            <IconCheck size={13} strokeWidth={2.5} />
            <span>
              Penghematan: {summary.totalSavedPercentage}% (-{formatBytes(summary.totalSavedBytes)})
            </span>
          </div>
        )}
      </div>

      {/* Visual Delta Bar (Proportional Size Comparison) */}
      <div className="space-y-2">
        <div className="flex items-baseline justify-between text-xs font-mono tabular-nums">
          <div>
            <span className="text-[#585a5e] dark:text-[#96989e]">Ukuran Awal: </span>
            <span className="font-semibold text-[#111214] dark:text-[#f4f4f6]">
              {formatBytes(summary.totalOriginalSize)}
            </span>
          </div>

          <div>
            <span className="text-[#585a5e] dark:text-[#96989e]">Ukuran Akhir: </span>
            <span className="font-semibold text-[#0052ff] dark:text-[#3b82f6]">
              {hasFinishedItems ? formatBytes(summary.totalResultSize) : formatBytes(summary.totalOriginalSize)}
            </span>
          </div>
        </div>

        {/* Visual Proportional Bar */}
        <div className="relative w-full h-3 rounded-full bg-[#f2f2f0] dark:bg-[#202124] overflow-hidden flex border border-[#e4e4e1] dark:border-[#282a2e]">
          {hasFinishedItems ? (
            <>
              {/* Compressed file footprint */}
              <div
                className="h-full bg-[#0052ff] dark:bg-[#3b82f6] transition-all duration-300"
                style={{ width: `${resultRatio}%` }}
                title={`Ukuran hasil: ${resultRatio}%`}
              />
              {/* Saved byte reduction bar */}
              <div
                className="h-full bg-emerald-500 dark:bg-emerald-400 transition-all duration-300 opacity-90"
                style={{ width: `${100 - resultRatio}%` }}
                title={`Hemat: ${100 - resultRatio}%`}
              />
            </>
          ) : (
            <div
              className={`h-full bg-[#e4e4e1] dark:bg-[#282a2e] transition-all ${
                isProcessing ? 'w-full animate-pulse bg-[#0052ff]/40' : 'w-full'
              }`}
            />
          )}
        </div>

        <div className="flex items-center justify-between text-[11px] font-mono text-[#585a5e] dark:text-[#96989e]">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-xs bg-[#0052ff] dark:bg-[#3b82f6]" />
            <span>Hasil ({resultRatio}%)</span>
          </div>
          {hasFinishedItems && (
            <div className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 font-medium">
              <span className="w-2 h-2 rounded-xs bg-emerald-500" />
              <span>Ruang Dihemat ({100 - resultRatio}%)</span>
            </div>
          )}
        </div>
      </div>

      {/* Processing or Zipping Active Progress */}
      {isProcessing && (
        <div className="pt-2 border-t border-[#e4e4e1] dark:border-[#282a2e] space-y-1.5">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-[#585a5e] dark:text-[#96989e]">Memproses kompresi gambar...</span>
            <span className="font-semibold text-[#111214] dark:text-[#f4f4f6]">{overallProgress}%</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-[#f2f2f0] dark:bg-[#202124] overflow-hidden">
            <div
              className="h-full bg-[#0052ff] dark:bg-[#3b82f6] transition-all duration-150"
              style={{ width: `${overallProgress}%` }}
            />
          </div>
        </div>
      )}

      {isZipping && (
        <div className="pt-2 border-t border-[#e4e4e1] dark:border-[#282a2e] space-y-1.5">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-[#585a5e] dark:text-[#96989e]">Mengemas arsip ZIP...</span>
            <span className="font-semibold text-[#111214] dark:text-[#f4f4f6]">{zipProgress}%</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-[#f2f2f0] dark:bg-[#202124] overflow-hidden">
            <div
              className="h-full bg-emerald-500 transition-all duration-150"
              style={{ width: `${zipProgress}%` }}
            />
          </div>
        </div>
      )}

      {/* Action Row */}
      <div className="pt-2 border-t border-[#e4e4e1] dark:border-[#282a2e] flex flex-wrap items-center gap-2.5">
        {isProcessing ? (
          <button
            type="button"
            onClick={onCancelCompress}
            className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-red-300 dark:border-red-800 bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-400 text-xs font-semibold hover:bg-red-100 transition-colors"
          >
            <IconX size={16} strokeWidth={2.5} />
            <span>Batalkan Proses Kompresi</span>
          </button>
        ) : hasFinishedItems ? (
          <>
            <button
              type="button"
              disabled={isZipping}
              onClick={onDownloadZip}
              className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#0052ff] dark:bg-[#3b82f6] text-white text-xs font-bold hover:opacity-95 transition-opacity shadow-xs disabled:opacity-50"
            >
              <IconDownload size={16} />
              <span>{isZipping ? 'Menyiapkan ZIP...' : `Unduh Semua Hasil (.ZIP)`}</span>
            </button>

            {canStart && (
              <button
                type="button"
                onClick={onStartCompress}
                className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#e4e4e1] dark:border-[#282a2e] bg-white dark:bg-[#18191c] text-[#111214] dark:text-[#f4f4f6] text-xs font-semibold hover:bg-[#f2f2f0] dark:hover:bg-[#202124] transition-colors"
                title="Kompres ulang antrean"
              >
                <IconRotateCcw size={14} />
                <span>Ulang</span>
              </button>
            )}
          </>
        ) : (
          <button
            type="button"
            disabled={!canStart}
            onClick={onStartCompress}
            className={`w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-xs font-bold transition-all ${
              canStart
                ? 'bg-[#111214] text-white dark:bg-white dark:text-[#111214] hover:opacity-90 shadow-xs'
                : 'bg-[#f2f2f0] dark:bg-[#202124] text-[#8a8d94] dark:text-[#63656c] cursor-not-allowed border border-[#e4e4e1] dark:border-[#282a2e]'
            }`}
          >
            <IconPlay size={15} />
            <span>Mulai Kompresi {summary.totalFiles > 0 ? `(${summary.totalFiles} File)` : ''}</span>
          </button>
        )}
      </div>
    </div>
  );
};
