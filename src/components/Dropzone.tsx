import React, { useRef, useState, useCallback, useEffect } from 'react';
import { MAX_FILES_LIMIT } from '../lib/fileLoader';
import { IconUpload } from './Icons';

interface DropzoneProps {
  onFilesSelected: (files: File[]) => void;
  isLoadingFiles?: boolean;
  fileCount: number;
}

export const Dropzone: React.FC<DropzoneProps> = ({
  onFilesSelected,
  isLoadingFiles = false,
  fileCount,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragOver, setIsDragOver] = useState(false);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const filesArray = Array.from(e.target.files);
      onFilesSelected(filesArray);
      e.target.value = '';
    }
  };

  const handlePaste = useCallback(
    (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;

      const pastedFiles: File[] = [];
      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        if (item.type.startsWith('image/')) {
          const file = item.getAsFile();
          if (file) {
            const namedFile = new File(
              [file],
              file.name.includes('.') ? file.name : `screenshot_${Date.now()}.png`,
              { type: file.type }
            );
            pastedFiles.push(namedFile);
          }
        }
      }

      if (pastedFiles.length > 0) {
        onFilesSelected(pastedFiles);
      }
    },
    [onFilesSelected]
  );

  useEffect(() => {
    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, [handlePaste]);

  return (
    <div
      className={`relative group cursor-pointer border transition-all text-center rounded-lg ${
        isDragOver
          ? 'border-[#0052ff] dark:border-[#3b82f6] bg-blue-50/30 dark:bg-blue-950/20 ring-2 ring-[#0052ff]/20'
          : 'border-dashed border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#18191c] hover:border-neutral-400 dark:hover:border-neutral-600'
      } ${
        fileCount > 0
          ? 'px-4 py-3.5 sm:py-4'
          : 'px-5 py-8 sm:px-8 sm:py-10'
      }`}
      onClick={() => fileInputRef.current?.click()}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragOver(true);
      }}
      onDragLeave={() => setIsDragOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setIsDragOver(false);
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
          onFilesSelected(Array.from(e.dataTransfer.files));
        }
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          fileInputRef.current?.click();
        }
      }}
      role="button"
      tabIndex={0}
      aria-label="Pilih gambar untuk dikompres"
    >
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/jpeg,image/png,image/webp,image/heic,image/heif,.heic,.heif,.jpg,.jpeg,.png,.webp"
        onChange={handleFileInput}
        className="hidden"
      />

      {fileCount > 0 ? (
        /* Compact Add-More State when files already queued */
        <div className="flex items-center justify-between gap-3 text-left pointer-events-none">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-7 h-7 rounded border border-neutral-200 dark:border-neutral-700 bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 flex items-center justify-center shrink-0">
              <IconUpload size={14} />
            </div>
            <div className="min-w-0">
              <span className="text-xs sm:text-sm font-semibold text-neutral-900 dark:text-neutral-100 block truncate">
                Tambah gambar lagi
              </span>
              <span className="text-[11px] text-neutral-500 dark:text-neutral-400 block">
                Tarik file ke sini atau klik untuk telusuri
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs font-mono font-medium text-neutral-600 dark:text-neutral-400 px-2 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800">
              <span className="hidden sm:inline">{fileCount} file dalam antrean</span>
              <span className="sm:hidden">{fileCount} file</span>
            </span>
          </div>
        </div>
      ) : (
        /* Clean Technical Empty State */
        <div className="max-w-md mx-auto pointer-events-none flex flex-col items-center">
          <div className="w-10 h-10 rounded-md border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800/60 text-neutral-700 dark:text-neutral-300 flex items-center justify-center mb-3">
            <IconUpload size={20} strokeWidth={1.5} />
          </div>

          <h3 className="text-sm sm:text-base font-semibold text-neutral-900 dark:text-neutral-100 mb-1">
            {isLoadingFiles ? 'Membaca data gambar...' : 'Tarik dan lepas gambar ke sini'}
          </h3>

          <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-4">
            Atau klik untuk telusuri file. Bisa juga tempel dari clipboard (<kbd className="px-1.5 py-0.5 font-mono text-[10px] rounded bg-neutral-100 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300">Ctrl+V</kbd>).
          </p>

          <div className="flex flex-wrap items-center justify-center gap-1.5 text-[11px] font-mono text-neutral-500 dark:text-neutral-400">
            <span className="px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 font-medium">JPG</span>
            <span className="px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 font-medium">PNG</span>
            <span className="px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 font-medium">WEBP</span>
            <span className="px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 font-medium">HEIC</span>
            <span className="text-neutral-300 dark:text-neutral-700 px-1">·</span>
            <span>Maks. {MAX_FILES_LIMIT} file</span>
            <span className="text-neutral-300 dark:text-neutral-700 px-1">·</span>
            <span>500 MB</span>
          </div>
        </div>
      )}
    </div>
  );
};
