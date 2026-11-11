import React from 'react';
import { ImageItem } from '../types';
import { formatBytes } from '../lib/formatBytes';
import { triggerFileDownload } from '../lib/zipBuilder';
import { IconEye, IconDownload, IconTrash, IconCheck, IconX } from './Icons';

interface FileItemProps {
  item: ImageItem;
  onRemove: (id: string) => void;
  onPreview: (item: ImageItem) => void;
  isProcessingBatch: boolean;
}

export const FileItem: React.FC<FileItemProps> = ({
  item,
  onRemove,
  onPreview,
  isProcessingBatch,
}) => {
  const isFinished =
    item.status === 'completed' ||
    item.status === 'optimal' ||
    item.status === 'target_not_reached';

  const handleDownloadSingle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (item.resultBlob && item.outputFileName) {
      triggerFileDownload(item.resultBlob, item.outputFileName);
    }
  };

  const handleRemoveClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onRemove(item.id);
  };

  return (
    <div
      className={`group relative flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 p-3 sm:p-3.5 rounded-lg border transition-all ${
        item.status === 'processing'
          ? 'bg-[#edf2ff]/50 dark:bg-[#142038]/40 border-[#0052ff]/40 dark:border-[#3b82f6]/40'
          : item.status === 'error'
          ? 'bg-red-50/40 dark:bg-red-950/20 border-red-200 dark:border-red-900/60'
          : 'bg-white dark:bg-[#18191c] border-[#e4e4e1] dark:border-[#282a2e] hover:border-[#8a8d94] dark:hover:border-[#63656c]'
      }`}
    >
      {/* Left: Thumbnail & Detailed Telemetry */}
      <div className="flex items-center gap-3 min-w-0 flex-1">
        <button
          type="button"
          onClick={() => onPreview(item)}
          aria-label={`Buka pratinjau perbandingan ${item.name}`}
          className="relative w-13 h-13 rounded-md overflow-hidden bg-[#f2f2f0] dark:bg-[#202124] shrink-0 border border-[#e4e4e1] dark:border-[#282a2e] flex items-center justify-center group/thumb focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052ff]"
          title="Klik untuk melihat perbandingan sebelum vs sesudah"
        >
          <img
            src={item.resultUrl || item.thumbnailUrl}
            alt={item.name}
            className="w-full h-full object-cover transition-transform duration-200 group-hover/thumb:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/thumb:opacity-100 transition-opacity flex items-center justify-center text-white">
            <IconEye size={18} />
          </div>
        </button>

        {/* File metadata */}
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex items-center gap-2">
            <span
              className="font-medium text-xs sm:text-sm text-[#111214] dark:text-[#f4f4f6] truncate block"
              title={item.name}
            >
              {item.name}
            </span>
            {item.status === 'optimal' && (
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#f2f2f0] dark:bg-[#202124] text-[#585a5e] dark:text-[#96989e] border border-[#e4e4e1] dark:border-[#282a2e] font-semibold">
                OPTIMAL
              </span>
            )}
          </div>

          {/* Size & Dimensions Row */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#585a5e] dark:text-[#96989e] font-mono tabular-nums">
            <span>{formatBytes(item.originalSize)}</span>
            {item.originalWidth > 0 && (
              <>
                <span className="text-[#8a8d94] dark:text-[#63656c]">·</span>
                <span>{item.originalWidth}×{item.originalHeight}</span>
              </>
            )}

            {isFinished && item.resultSize !== undefined && (
              <>
                <span className="text-[#8a8d94] dark:text-[#63656c]">→</span>
                <span className="font-semibold text-[#0052ff] dark:text-[#3b82f6]">
                  {formatBytes(item.resultSize)}
                </span>
                {item.savedPercentage !== undefined && item.savedPercentage > 0 && (
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">
                    (-{item.savedPercentage}%)
                  </span>
                )}
              </>
            )}
          </div>

          {/* Status Message */}
          {item.statusMessage && item.status !== 'idle' && (
            <div className="text-[11px] text-[#585a5e] dark:text-[#96989e] flex items-center gap-1.5 font-mono">
              {(item.status === 'completed' || item.status === 'optimal') && (
                <IconCheck size={12} className="text-emerald-500 shrink-0" strokeWidth={2.5} />
              )}
              {item.status === 'error' && (
                <IconX size={12} className="text-red-500 shrink-0" strokeWidth={2.5} />
              )}
              <span className="truncate">{item.statusMessage}</span>
            </div>
          )}

          {/* Processing Progress Bar */}
          {item.status === 'processing' && (
            <div className="w-full bg-[#f2f2f0] dark:bg-[#202124] rounded-full h-1.5 overflow-hidden mt-1.5">
              <div
                className="bg-[#0052ff] dark:bg-[#3b82f6] h-full transition-all duration-150"
                style={{ width: `${Math.max(item.progress, 15)}%` }}
              />
            </div>
          )}
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center justify-end gap-2 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-[#e4e4e1] dark:border-[#282a2e]">
        <button
          type="button"
          onClick={() => onPreview(item)}
          aria-label={`Bandingkan visual sebelum dan sesudah untuk ${item.name}`}
          className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono text-[#585a5e] hover:text-[#111214] dark:text-[#96989e] dark:hover:text-[#f4f4f6] rounded-md border border-[#e4e4e1] dark:border-[#282a2e] hover:bg-[#f2f2f0] dark:hover:bg-[#202124] transition-colors"
          title="Bandingkan visual sebelum vs sesudah"
        >
          <IconEye size={14} />
          <span>Bandingkan</span>
        </button>

        {isFinished && item.resultBlob && (
          <button
            type="button"
            onClick={handleDownloadSingle}
            aria-label={`Unduh file hasil kompresi ${item.outputFileName || item.name}`}
            className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono font-semibold text-white bg-[#0052ff] dark:bg-[#3b82f6] hover:opacity-90 rounded-md transition-opacity shadow-xs"
            title="Unduh file hasil kompresi ini"
          >
            <IconDownload size={14} />
            <span>Unduh</span>
          </button>
        )}

        <button
          type="button"
          disabled={isProcessingBatch && item.status === 'processing'}
          onClick={handleRemoveClick}
          aria-label={`Hapus file ${item.name} dari antrean`}
          className="min-h-[36px] min-w-[36px] flex items-center justify-center p-2 text-[#8a8d94] hover:text-red-500 dark:text-[#63656c] dark:hover:text-red-400 rounded-md hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
          title="Hapus dari antrean"
        >
          <IconTrash size={16} />
        </button>
      </div>
    </div>
  );
};
