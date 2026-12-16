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
      className={`border border-ink transition-colors ${
        isDragging ? 'bg-head-bg' : 'bg-surface'
      }`}
    >
      <div className="border-b border-line-soft bg-head-bg px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-muted">
        01 — INPUT FOTO
      </div>

      <div className="flex flex-col items-center justify-center px-6 py-14 text-center sm:py-20">
        <div className="mb-4 flex h-12 w-12 items-center justify-center border border-ink bg-paper">
          <svg
            className="h-5 w-5 text-ink"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            aria-hidden="true"
          >
            <path d="M12 16V4m0 0-4 4m4-4 4 4" strokeLinecap="square" />
            <path d="M4 17v3h16v-3" strokeLinecap="square" />
          </svg>
        </div>

        <h1 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">
          Tarik &amp; lepas foto di sini
        </h1>
        <p className="mt-1.5 max-w-md text-sm text-muted">
          Kompres banyak foto sekaligus langsung di browser Anda. Tanpa upload ke server, tanpa akun.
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

        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="mt-6 border border-ink bg-ink px-5 py-2.5 text-sm font-semibold text-surface transition-colors hover:bg-ink/90"
        >
          Pilih dari perangkat
        </button>

        <div className="mt-8 grid w-full max-w-lg grid-cols-1 gap-3 border-t border-line-soft pt-5 text-left sm:grid-cols-2">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
              Format &amp; Batas
            </p>
            <p className="mt-0.5 text-xs font-medium text-ink">
              JPG, PNG, WebP · Maks. 30 MB per foto
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
              Privasi EXIF
            </p>
            <p className="mt-0.5 text-xs font-medium text-ink">
              Metadata EXIF (GPS, kamera) otomatis hilang
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
