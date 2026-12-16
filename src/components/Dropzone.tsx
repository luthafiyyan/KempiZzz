import React, { useRef, useState } from 'react';

interface DropzoneProps {
  onFilesSelected: (files: FileList | File[]) => void;
}

export const Dropzone: React.FC<DropzoneProps> = ({ onFilesSelected }) => {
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
      className={`rounded-2xl border bg-surface p-3 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors duration-150 ${
        isDragging ? 'border-accent bg-accent-soft/40' : 'border-border'
      }`}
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
        className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-14 text-center transition-colors duration-150 sm:py-20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
          isDragging
            ? 'border-accent bg-accent-soft/60'
            : 'border-border bg-canvas/50 hover:border-slate-300 hover:bg-subtle/60'
        }`}
      >
        <div
          className={`mb-5 flex h-14 w-14 items-center justify-center rounded-xl border transition-colors ${
            isDragging
              ? 'border-accent/30 bg-accent text-white'
              : 'border-border bg-surface text-accent shadow-sm'
          }`}
        >
          <svg
            className="h-6 w-6"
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

        <h2 className="text-xl font-bold tracking-tight text-ink sm:text-2xl [text-wrap:balance]">
          {isDragging ? 'Lepaskan foto untuk mulai mengompres' : 'Tarik dan jatuhkan foto di sini'}
        </h2>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
          Pilih banyak foto sekaligus untuk dikompres otomatis di perangkat Anda, atau tekan{' '}
          <kbd className="rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-[11px] font-medium text-ink">
            Ctrl+V
          </kbd>{' '}
          untuk menempel gambar.
        </p>

        <input
          ref={inputRef}
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp"
          onChange={handleChange}
          className="sr-only"
          aria-label="Pilih foto dari perangkat"
        />

        <span className="mt-6 inline-flex items-center gap-2 rounded-lg bg-ink px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0">
          Pilih dari perangkat
        </span>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-muted">
          <span>JPG, PNG, WebP</span>
          <span aria-hidden="true">·</span>
          <span>Maks. 30 MB per foto</span>
          <span aria-hidden="true">·</span>
          <span>EXIF otomatis dihapus</span>
        </div>
      </div>
    </div>
  );
};
