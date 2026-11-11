import React, { useState } from 'react';
import { ImageItem } from '../types';
import { FileItem } from './FileItem';
import { formatBytes } from '../lib/formatBytes';
import { IconRotateCcw, IconSearch } from './Icons';

interface FileListProps {
  items: ImageItem[];
  onRemoveItem: (id: string) => void;
  onClearAll: () => void;
  onPreviewItem: (item: ImageItem) => void;
  isProcessingBatch: boolean;
}

export const FileList: React.FC<FileListProps> = ({
  items,
  onRemoveItem,
  onClearAll,
  onPreviewItem,
  isProcessingBatch,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'completed' | 'pending' | 'optimal'>('all');

  const filteredItems = items.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchesSearch) return false;

    if (statusFilter === 'completed') {
      return item.status === 'completed' || item.status === 'target_not_reached';
    }
    if (statusFilter === 'optimal') {
      return item.status === 'optimal';
    }
    if (statusFilter === 'pending') {
      return item.status === 'idle' || item.status === 'processing';
    }
    return true;
  });

  const totalBytes = items.reduce((acc, it) => acc + it.originalSize, 0);

  return (
    <div className="space-y-3">
      {/* Header toolbar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 pb-2 border-b border-neutral-200 dark:border-neutral-800">
        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="font-bold text-neutral-900 dark:text-neutral-100 uppercase tracking-wider">
            ANTREAN FILE
          </span>
          <span className="px-1.5 py-0.2 rounded bg-neutral-200 dark:bg-neutral-800 font-semibold text-neutral-700 dark:text-neutral-300">
            {items.length}
          </span>
          <span className="text-neutral-300 dark:text-neutral-700">/</span>
          <span className="text-neutral-500 dark:text-neutral-400">{formatBytes(totalBytes)}</span>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
          {/* Quick filter tabs */}
          {items.length > 4 && (
            <div className="flex items-center gap-1 p-0.5 bg-neutral-100 dark:bg-neutral-800 rounded text-xs font-mono">
              <button
                type="button"
                onClick={() => setStatusFilter('all')}
                className={`px-2 py-0.5 rounded transition-colors cursor-pointer ${
                  statusFilter === 'all'
                    ? 'bg-white dark:bg-neutral-900 font-semibold text-neutral-900 dark:text-white shadow-2xs'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
                }`}
              >
                Semua
              </button>
              <button
                type="button"
                onClick={() => setStatusFilter('completed')}
                className={`px-2 py-0.5 rounded transition-colors cursor-pointer ${
                  statusFilter === 'completed'
                    ? 'bg-white dark:bg-neutral-900 font-semibold text-neutral-900 dark:text-white shadow-2xs'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
                }`}
              >
                Selesai
              </button>
            </div>
          )}

          {/* Reset all button */}
          <button
            type="button"
            disabled={isProcessingBatch}
            onClick={onClearAll}
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-mono font-medium text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-950/40 rounded transition-colors ml-auto cursor-pointer"
          >
            <IconRotateCcw size={12} />
            <span>Kosongkan</span>
          </button>
        </div>
      </div>

      {/* Search bar if multiple items */}
      {items.length > 5 && (
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari file dalam antrean..."
            className="w-full pl-8 pr-3 py-1.5 text-xs font-mono rounded border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white placeholder:text-neutral-400 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#0052ff]"
          />
          <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none">
            <IconSearch size={13} />
          </span>
        </div>
      )}

      {/* Item list with responsive scroll ceiling */}
      <div className="space-y-2 max-h-[360px] sm:max-h-[560px] overflow-y-auto pr-0.5">
        {filteredItems.map((item) => (
          <FileItem
            key={item.id}
            item={item}
            onRemove={onRemoveItem}
            onPreview={onPreviewItem}
            isProcessingBatch={isProcessingBatch}
          />
        ))}

        {filteredItems.length === 0 && searchQuery && (
          <div className="text-center py-8 text-xs font-mono text-neutral-400">
            Tidak ada file yang cocok dengan "{searchQuery}"
          </div>
        )}
      </div>
    </div>
  );
};
