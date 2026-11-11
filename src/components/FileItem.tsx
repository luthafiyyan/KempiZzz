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
      className={`group relative flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3 rounded-md border transition-all ${
        item.status === 'processing'
          ? 'bg-blue-50/20 dark:bg-blue-950/20 border-[#0052ff]/40 dark:border-[#3b82f6]/40'
          : item.status === 'error'
          ? 'bg-red-50/20 dark:bg-red-950/20 border-red-200 dark:border-red-900/60'
          : 'bg-white dark:bg-[#18191c] border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700'
      }`}
    >
      {/* Left: Thumbnail & Telemetry */}
      <div className="flex items-center gap-3 min-w-0 flex-1">
        <button
          type="button"
          onClick={() => onPreview(item)}
          className="relative w-12 h-12 rounded overflow-hidden bg-neutral-100 dark:bg-neutral-800 shrink-0 border border-neutral-200 dark:border-neutral-700 flex items-center justify-center group/thumb cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052ff]"
          title="Klik untuk melihat perbandingan sebelum & sesudah"
        >
          <img
            src={item.resultUrl || item.thumbnailUrl}
            alt={item.name}
            className="w-full h-full object-cover transition-transform duration-200 group-hover/thumb:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/thumb:opacity-100 transition-opacity flex items-center justify-center text-white">
            <IconEye size={16} />
          </div>
        </button>

        {/* File metadata */}
        <div className="min-w-0 flex-1 space-y-0.5">
          <div className="flex items-center gap-2">
            <span
              className="font-medium text-xs sm:text-sm text-neutral-900 dark:text-neutral-100 truncate block max-w-[200px] sm:max-w-xs md:max-w-md"
              title={item.name}
            >
              {item.name}
            </span>
            {item.status === 'optimal' && (
              <span className="text-[10px] font-mono px-1 py-0.2 rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 font-medium">
                OPTIMAL
              </span>
            )}
          </div>

          {/* Size & Dimensions Row */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-neutral-500 dark:text-neutral-400 font-mono tabular-nums">
            <span>{formatBytes(item.originalSize)}</span>
            {item.originalWidth > 0 && (
              <>
                <span className="text-neutral-300 dark:text-neutral-700">·</span>
                <span>{item.originalWidth}×{item.originalHeight}</span>
              </>
            )}

            {isFinished && item.resultSize !== undefined && (
              <>
                <span className="text-neutral-300 dark:text-neutral-700">→</span>
                <span className="font-semibold text-[#0052ff] dark:text-[#3b82f6]">
                  {formatBytes(item.resultSize)}
                </span>
                {item.savedPercentage !== undefined && item.savedPercentage > 0 && (
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                    (-{item.savedPercentage}%)
                  </span>
                )}
              </>
            )}
          </div>

          {/* Status Message */}
          {item.statusMessage && item.status !== 'idle' && (
            <div className="text-[11px] text-neutral-500 dark:text-neutral-400 flex items-center gap-1 font-mono">
              {(item.status === 'completed' || item.status === 'optimal') && (
                <IconCheck size={12} className="text-emerald-500 shrink-0" />
              )}
              {item.status === 'error' && (
                <IconX size={12} className="text-red-500 shrink-0" />
              )}
              <span className="truncate">{item.statusMessage}</span>
            </div>
          )}

          {/* Processing Progress Bar */}
          {item.status === 'processing' && (
            <div className="w-full bg-neutral-200 dark:bg-neutral-800 rounded-full h-1 overflow-hidden mt-1">
              <div
                className="bg-[#0052ff] dark:bg-[#3b82f6] h-full transition-all duration-150"
                style={{ width: `${Math.max(item.progress, 15)}%` }}
              />
            </div>
          )}
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center justify-end gap-1.5 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-neutral-100 dark:border-neutral-800">
        <button
          type="button"
          onClick={() => onPreview(item)}
          className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-mono text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white rounded border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
          title="Bandingkan visual sebelum vs sesudah"
        >
          <IconEye size={13} />
          <span>Bandingkan</span>
        </button>

        {isFinished && item.resultBlob && (
          <button
            type="button"
            onClick={handleDownloadSingle}
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-mono font-medium text-white bg-[#0052ff] dark:bg-[#3b82f6] hover:opacity-90 rounded transition-opacity cursor-pointer shadow-2xs"
            title="Unduh file hasil kompresi ini"
          >
            <IconDownload size={13} />
            <span>Unduh</span>
          </button>
        )}

        <button
          type="button"
          disabled={isProcessingBatch && item.status === 'processing'}
          onClick={handleRemoveClick}
          className="p-1.5 text-neutral-400 hover:text-red-500 rounded hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors cursor-pointer"
          title="Hapus dari antrean"
        >
          <IconTrash size={15} />
        </button>
      </div>
    </div>
  );
};
