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
    <div className="space-y-3.5">
      {/* Header toolbar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-[#e4e4e1] dark:border-[#282a2e]">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-semibold tracking-tight text-[#111214] dark:text-[#f4f4f6]">
            Antrean Gambar
          </h2>
          <span className="px-2 py-0.5 rounded text-xs font-mono font-semibold bg-[#f2f2f0] dark:bg-[#202124] text-[#111214] dark:text-[#f4f4f6] border border-[#e4e4e1] dark:border-[#282a2e]">
            {items.length}
          </span>
          <span className="text-[#8a8d94] dark:text-[#63656c] font-mono">/</span>
          <span className="text-xs font-mono text-[#585a5e] dark:text-[#96989e]">{formatBytes(totalBytes)}</span>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
          {/* Quick filter tabs */}
          {items.length > 4 && (
            <div className="flex items-center gap-1 p-1 bg-[#f2f2f0] dark:bg-[#202124] rounded-lg border border-[#e4e4e1] dark:border-[#282a2e] text-xs font-medium">
              <button
                type="button"
                onClick={() => setStatusFilter('all')}
                className={`min-h-[32px] px-2.5 py-1 rounded-md transition-colors ${
                  statusFilter === 'all'
                    ? 'bg-white dark:bg-[#18191c] font-semibold text-[#111214] dark:text-[#f4f4f6] shadow-xs'
                    : 'text-[#585a5e] dark:text-[#96989e] hover:text-[#111214] dark:hover:text-[#f4f4f6]'
                }`}
              >
                Semua
              </button>
              <button
                type="button"
                onClick={() => setStatusFilter('completed')}
                className={`min-h-[32px] px-2.5 py-1 rounded-md transition-colors ${
                  statusFilter === 'completed'
                    ? 'bg-white dark:bg-[#18191c] font-semibold text-[#111214] dark:text-[#f4f4f6] shadow-xs'
                    : 'text-[#585a5e] dark:text-[#96989e] hover:text-[#111214] dark:hover:text-[#f4f4f6]'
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
            className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-md transition-colors ml-auto border border-transparent hover:border-red-200 dark:hover:border-red-900/40"
          >
            <IconRotateCcw size={13} />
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
            placeholder="Cari nama file dalam antrean..."
            aria-label="Cari nama file dalam antrean"
            className="w-full min-h-[38px] pl-9 pr-3 py-1.5 text-xs font-mono rounded-md border border-[#e4e4e1] dark:border-[#282a2e] bg-white dark:bg-[#18191c] text-[#111214] dark:text-[#f4f4f6] placeholder:text-[#8a8d94] dark:placeholder:text-[#63656c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052ff]"
          />
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8a8d94] dark:text-[#63656c] pointer-events-none">
            <IconSearch size={14} />
          </span>
        </div>
      )}

      {/* Item list with responsive scroll ceiling */}
      <div className="space-y-2.5 max-h-[400px] sm:max-h-[580px] overflow-y-auto pr-1">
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
          <div className="text-center py-10 text-xs font-mono text-[#585a5e] dark:text-[#96989e] bg-[#f9f9f8] dark:bg-[#101113]/50 rounded-lg border border-dashed border-[#e4e4e1] dark:border-[#282a2e]">
            Tidak ada file yang cocok dengan &quot;{searchQuery}&quot;
          </div>
        )}
      </div>
    </div>
  );
};
