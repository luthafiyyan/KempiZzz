import React from 'react';

interface HeaderProps {
  onPickFiles: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onPickFiles }) => {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-surface/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        {/* Zone 1: Brand wordmark only */}
        <a
          href="#kompresor"
          className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-ink whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <svg
            className="h-6 w-6 shrink-0 text-accent"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <rect width="24" height="24" rx="6" fill="currentColor" />
            <path
              d="M7 9.5h10M9 12h6M7 14.5h10"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <span>KempiZzz</span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-muted"
        >
          <a
            href="#kompresor"
            className="hover:text-ink transition-colors whitespace-nowrap shrink-0"
          >
            Kompresor
          </a>
          <a
            href="#keunggulan"
            className="hover:text-ink transition-colors whitespace-nowrap shrink-0"
          >
            Keunggulan
          </a>
          <a
            href="#privasi"
            className="hover:text-ink transition-colors whitespace-nowrap shrink-0"
          >
            Privasi
          </a>
          <a
            href="#faq"
            className="hover:text-ink transition-colors whitespace-nowrap shrink-0"
          >
            FAQ
          </a>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onPickFiles}
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-accent-hover whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M12 5v14M5 12h14" strokeLinecap="round" />
            </svg>
            <span>Pilih Foto</span>
          </button>
        </div>
      </div>
    </header>
  );
};
