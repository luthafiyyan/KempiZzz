import React, { useRef, useState } from 'react';

interface DropzoneProps {
  onFilesSelected: (files: FileList | File[]) => void;
  className?: string;
}

export const Dropzone: React.FC<DropzoneProps> = ({ onFilesSelected, className = '' }) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isDragging) setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.currentTarget.contains(e.relatedTarget as Node)) return;
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onFilesSelected(e.dataTransfer.files);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFilesSelected(e.target.files);
      e.target.value = '';
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`rounded-2xl border bg-surface p-2.5 sm:p-3 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors duration-150 ${
        isDragging ? 'border-accent bg-accent-soft/40' : 'border-border'
      } ${className}`}
    >
      <div
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        className={`group flex h-full min-h-[210px] sm:min-h-[300px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-4 py-7 sm:px-6 sm:py-10 text-center transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
          isDragging
            ? 'border-accent bg-accent-soft/60'
            : 'border-border bg-canvas/50 hover:border-slate-300 hover:bg-subtle/60'
        }`}
      >
        <div
          className={`mb-3.5 sm:mb-4 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl border transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isDragging
              ? '-translate-y-1 scale-105 border-accent/30 bg-accent text-white'
              : 'border-border bg-surface text-accent shadow-sm group-hover:-translate-y-0.5'
          }`}
        >
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <path
              d="M4 16.5v1.75A2.75 2.75 0 0 0 6.75 21h10.5A2.75 2.75 0 0 0 20 18.25V16.5"
              strokeLinecap="round"
            />
            <path d="M12 15V4m0 0-4 4m4-4 4 4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        <h2 className="text-base font-bold tracking-tight text-ink sm:text-xl [text-wrap:balance]">
          {isDragging ? (
            'Lepaskan foto untuk mulai mengompres'
          ) : (
            <>
              <span className="sm:hidden">Ketuk untuk memilih foto dari perangkat</span>
              <span className="hidden sm:inline">Tarik &amp; jatuhkan foto di sini</span>
            </>
          )}
        </h2>
        <p className="mt-1.5 max-w-sm text-xs sm:text-sm leading-relaxed text-muted">
          <span className="sm:hidden">
            Pilih satu atau banyak foto sekaligus dari galeri maupun pengelola file.
          </span>
          <span className="hidden sm:inline">
            Klik area ini untuk memilih file, atau tekan{' '}
            <kbd className="rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-[11px] font-medium text-ink">
              Ctrl+V
            </kbd>{' '}
            untuk menempel gambar.
          </span>
        </p>

        <input
          ref={inputRef}
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
          onChange={handleChange}
          className="sr-only"
          aria-label="Pilih foto dari perangkat"
        />

        <span className="mt-4 sm:mt-5 inline-flex min-h-[40px] items-center rounded-lg border border-border bg-surface px-4 py-2 text-xs font-semibold text-ink shadow-sm transition-transform duration-150 group-hover:bg-subtle group-active:scale-[0.98] whitespace-nowrap shrink-0">
          Jelajahi Berkas
        </span>

        <div className="mt-5 sm:mt-6 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[11px] sm:text-xs text-muted">
          <span>JPG · PNG · WebP</span>
          <span aria-hidden="true">·</span>
          <span>Maks. 30 MB / foto</span>
          <span aria-hidden="true">·</span>
          <span>EXIF dihapus</span>
        </div>
      </div>
    </div>
  );
};
