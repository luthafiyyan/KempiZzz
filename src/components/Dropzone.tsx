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
              file.name.includes('.') ? file.name : `tangkapan_layar_${Date.now()}.png`,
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
      className={`relative group border transition-all text-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052ff] dark:focus-visible:ring-[#3b82f6] ${
        isDragOver
          ? 'border-[#0052ff] dark:border-[#3b82f6] bg-[#edf2ff] dark:bg-[#142038] ring-2 ring-[#0052ff]/30'
          : 'border-dashed border-[#e4e4e1] dark:border-[#282a2e] bg-white dark:bg-[#18191c] hover:border-[#585a5e] dark:hover:border-[#96989e]'
      } ${
        fileCount > 0
          ? 'p-3.5 sm:p-4'
          : 'p-6 sm:p-10'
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
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left pointer-events-none">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded border border-[#e4e4e1] dark:border-[#282a2e] bg-[#f2f2f0] dark:bg-[#202124] text-[#111214] dark:text-[#f4f4f6] flex items-center justify-center shrink-0">
              <IconUpload size={16} />
            </div>
            <div className="min-w-0">
              <span className="text-sm font-semibold text-[#111214] dark:text-[#f4f4f6] block truncate">
                Tambah gambar lagi
              </span>
              <span className="text-xs text-[#585a5e] dark:text-[#96989e] block">
                Tarik file ke sini, tempel dari clipboard, atau klik untuk memilih
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
            <span className="text-xs font-mono font-medium text-[#585a5e] dark:text-[#96989e] px-2.5 py-1 rounded bg-[#f2f2f0] dark:bg-[#202124] border border-[#e4e4e1] dark:border-[#282a2e]">
              <span className="hidden sm:inline">{fileCount} file dalam antrean</span>
              <span className="sm:hidden">{fileCount} file</span>
            </span>
          </div>
        </div>
      ) : (
        /* Clean Technical Empty State */
        <div className="max-w-lg mx-auto pointer-events-none flex flex-col items-center">
          <div className="w-12 h-12 rounded-lg border border-[#e4e4e1] dark:border-[#282a2e] bg-[#f2f2f0] dark:bg-[#202124] text-[#111214] dark:text-[#f4f4f6] flex items-center justify-center mb-3.5 transition-transform duration-150 group-hover:scale-105">
            <IconUpload size={22} strokeWidth={1.5} />
          </div>

          <h3 className="text-base sm:text-lg font-semibold text-[#111214] dark:text-[#f4f4f6] mb-1.5">
            {isLoadingFiles ? 'Membaca data gambar...' : 'Tarik dan lepas gambar ke sini'}
          </h3>

          <p className="text-xs sm:text-sm text-[#585a5e] dark:text-[#96989e] mb-4 text-center max-w-sm">
            Klik untuk menelusuri file atau tempel langsung gambar tangkapan layar dengan{' '}
            <kbd className="px-1.5 py-0.5 font-mono text-[11px] rounded bg-[#f2f2f0] dark:bg-[#202124] border border-[#e4e4e1] dark:border-[#282a2e] text-[#111214] dark:text-[#f4f4f6]">
              Ctrl+V
            </kbd>
          </p>

          <div className="flex flex-wrap items-center justify-center gap-1.5 text-xs font-mono text-[#585a5e] dark:text-[#96989e]">
            <span className="px-2 py-0.5 rounded bg-[#f2f2f0] dark:bg-[#202124] border border-[#e4e4e1] dark:border-[#282a2e] font-medium">
              JPG
            </span>
            <span className="px-2 py-0.5 rounded bg-[#f2f2f0] dark:bg-[#202124] border border-[#e4e4e1] dark:border-[#282a2e] font-medium">
              PNG
            </span>
            <span className="px-2 py-0.5 rounded bg-[#f2f2f0] dark:bg-[#202124] border border-[#e4e4e1] dark:border-[#282a2e] font-medium">
              WEBP
            </span>
            <span className="px-2 py-0.5 rounded bg-[#f2f2f0] dark:bg-[#202124] border border-[#e4e4e1] dark:border-[#282a2e] font-medium">
              HEIC
            </span>
            <span className="text-[#8a8d94] dark:text-[#63656c] px-0.5">·</span>
            <span>Maksimal {MAX_FILES_LIMIT} file</span>
            <span className="text-[#8a8d94] dark:text-[#63656c] px-0.5">·</span>
            <span>Hingga 500 MB</span>
          </div>
        </div>
      )}
    </div>
  );
};
