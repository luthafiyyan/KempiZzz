import React, { useState } from 'react';

export type AppView = 'kompresor' | 'keunggulan' | 'privasi' | 'faq';

interface HeaderProps {
  activeView: AppView;
  itemCount: number;
  onNavigate: (view: AppView) => void;
  onPickFiles: () => void;
}

const NAV_ITEMS: { id: AppView; label: string }[] = [
  { id: 'kompresor', label: 'Kompresor' },
  { id: 'keunggulan', label: 'Keunggulan' },
  { id: 'privasi', label: 'Privasi' },
  { id: 'faq', label: 'FAQ' },
];

export const Header: React.FC<HeaderProps> = ({
  activeView,
  itemCount,
  onNavigate,
  onPickFiles,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (view: AppView) => {
    setMobileMenuOpen(false);
    onNavigate(view);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-surface/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 sm:gap-6 lg:gap-8 px-4 py-3 sm:py-3.5 sm:px-6">
        {/* Zone 1: Brand wordmark only */}
        <button
          type="button"
          onClick={() => handleNavClick('kompresor')}
          className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-ink whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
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
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-4 lg:gap-6 text-sm"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            const label =
              item.id === 'kompresor' && itemCount > 0
                ? `Kompresor (${itemCount})`
                : item.label;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleNavClick(item.id)}
                className={`relative py-1 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
                  isActive
                    ? 'font-semibold text-ink'
                    : 'font-medium text-muted hover:text-ink'
                }`}
              >
                {label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-3.5 h-0.5 bg-accent animate-fade"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary action + mobile menu button */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onPickFiles();
            }}
            className="inline-flex min-h-[40px] items-center gap-1.5 sm:gap-2 rounded-lg bg-accent px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-sm transition-[transform,background-color] duration-150 hover:bg-accent-hover active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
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

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="Buka menu navigasi"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-ink transition-colors hover:bg-subtle active:scale-95 md:hidden"
          >
            <svg
              className="h-[18px] w-[18px]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              {mobileMenuOpen ? (
                <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Compact mobile menu drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Menu mobile"
          className="animate-slide-down border-t border-border bg-surface px-4 py-2 md:hidden"
        >
          <div className="flex flex-col divide-y divide-border">
            {NAV_ITEMS.map((item) => {
              const isActive = activeView === item.id;
              const label =
                item.id === 'kompresor' && itemCount > 0
                  ? `Kompresor (${itemCount})`
                  : item.label;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex min-h-[44px] w-full items-center justify-between py-2.5 text-left text-sm transition-colors ${
                    isActive ? 'font-semibold text-accent' : 'font-medium text-ink'
                  }`}
                >
                  <span>{label}</span>
                  {isActive && (
                    <span className="text-xs font-medium text-accent">Aktif</span>
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
};
