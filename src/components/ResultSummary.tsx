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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-neutral-200 dark:border-neutral-800">
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
            TELEMETRI STATUS
          </span>
          <span className="text-neutral-300 dark:text-neutral-700">/</span>
          <span className="text-xs font-mono font-medium text-neutral-800 dark:text-neutral-200">
            {summary.completedFiles} dari {summary.totalFiles} selesai
          </span>
        </div>

        {hasFinishedItems && summary.totalSavedPercentage > 0 && (
          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-mono font-semibold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/60 w-fit">
            <IconCheck size={13} strokeWidth={2.5} />
            <span>
              <span className="hidden sm:inline">PENGHEMATAN: </span>
              {summary.totalSavedPercentage}% (-{formatBytes(summary.totalSavedBytes)})
            </span>
          </div>
        )}
      </div>

      {/* Visual Delta Bar (Proportional Size Comparison) */}
      <div className="space-y-2">
        <div className="flex items-baseline justify-between text-xs font-mono tabular-nums">
          <div>
            <span className="text-neutral-500 dark:text-neutral-400">Ukuran Awal: </span>
            <span className="font-semibold text-neutral-900 dark:text-neutral-100">
              {formatBytes(summary.totalOriginalSize)}
            </span>
          </div>

          <div>
            <span className="text-neutral-500 dark:text-neutral-400">Ukuran Akhir: </span>
            <span className="font-semibold text-[#0052ff] dark:text-[#3b82f6]">
              {hasFinishedItems ? formatBytes(summary.totalResultSize) : formatBytes(summary.totalOriginalSize)}
            </span>
          </div>
        </div>

        {/* Visual Proportional Bar */}
        <div className="relative w-full h-3 rounded-full bg-neutral-200 dark:bg-neutral-800 overflow-hidden flex">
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
              className={`h-full bg-neutral-300 dark:bg-neutral-700 transition-all ${
                isProcessing ? 'w-full animate-pulse bg-blue-400' : 'w-full'
              }`}
            />
          )}
        </div>

        <div className="flex items-center justify-between text-[11px] font-mono text-neutral-500 dark:text-neutral-400">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-xs bg-[#0052ff] dark:bg-[#3b82f6]" />
            <span>Hasil ({resultRatio}%)</span>
          </div>
          {hasFinishedItems && (
            <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-medium">
              <span className="w-2 h-2 rounded-xs bg-emerald-500" />
              <span>Ruang yang Dihemat ({100 - resultRatio}%)</span>
            </div>
          )}
        </div>
      </div>

      {/* Processing or Zipping Active Progress */}
      {isProcessing && (
        <div className="pt-2 border-t border-neutral-100 dark:border-neutral-800/80 space-y-1.5">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-neutral-600 dark:text-neutral-400">Memproses kompresi gambar...</span>
            <span className="font-semibold text-neutral-900 dark:text-neutral-100">{overallProgress}%</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-neutral-200 dark:bg-neutral-800 overflow-hidden">
            <div
              className="h-full bg-[#0052ff] dark:bg-[#3b82f6] transition-all duration-150"
              style={{ width: `${overallProgress}%` }}
            />
          </div>
        </div>
      )}

      {isZipping && (
        <div className="pt-2 border-t border-neutral-100 dark:border-neutral-800/80 space-y-1.5">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-neutral-600 dark:text-neutral-400">Mengemas file ZIP...</span>
            <span className="font-semibold text-neutral-900 dark:text-neutral-100">{zipProgress}%</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-neutral-200 dark:bg-neutral-800 overflow-hidden">
            <div
              className="h-full bg-emerald-500 transition-all duration-150"
              style={{ width: `${zipProgress}%` }}
            />
          </div>
        </div>
      )}

      {/* Action Row */}
      <div className="pt-2 border-t border-neutral-200 dark:border-neutral-800 flex flex-wrap items-center gap-2.5">
        {isProcessing ? (
          <button
            type="button"
            onClick={onCancelCompress}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md border border-red-300 dark:border-red-800 bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-400 text-xs font-semibold hover:bg-red-100 transition-colors cursor-pointer"
          >
            <IconX size={15} />
            <span>Batalkan Proses</span>
          </button>
        ) : hasFinishedItems ? (
          <>
            <button
              type="button"
              disabled={isZipping}
              onClick={onDownloadZip}
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-[#0052ff] dark:bg-[#3b82f6] text-white text-xs font-bold hover:opacity-95 transition-opacity shadow-xs cursor-pointer disabled:opacity-50"
            >
              <IconDownload size={16} />
              <span>{isZipping ? 'Menyiapkan ZIP...' : `Unduh Semua (.ZIP)`}</span>
            </button>

            {canStart && (
              <button
                type="button"
                onClick={onStartCompress}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-md border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 text-xs font-semibold hover:bg-neutral-50 dark:hover:bg-neutral-700 transition-colors cursor-pointer"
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
            className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md text-xs font-bold transition-all ${
              canStart
                ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 hover:opacity-90 cursor-pointer shadow-xs'
                : 'bg-neutral-200 dark:bg-neutral-800 text-neutral-400 dark:text-neutral-600 cursor-not-allowed'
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
