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
            className="h-7 w-7 shrink-0"
            viewBox="0 0 64 64"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="kempizzz-header-grad"
                x1="4"
                y1="4"
                x2="60"
                y2="60"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="55%" stopColor="#2563EB" />
                <stop offset="100%" stopColor="#1D4ED8" />
              </linearGradient>
            </defs>
            <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#kempizzz-header-grad)" />
            <path
              d="M10.5 10.5L16.5 16.5M12 16.5H16.5V12"
              stroke="#FFFFFF"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M53.5 53.5L47.5 47.5M52 47.5H47.5V52"
              stroke="#FFFFFF"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect x="19" y="19" width="26" height="26" rx="6" fill="#FFFFFF" />
            <circle cx="26.5" cy="26.5" r="2.3" fill="#2563EB" />
            <path
              d="M22.5 39.5L29.5 31.5L34 36L37 32.8L41.5 39.5H22.5Z"
              fill="#2563EB"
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
