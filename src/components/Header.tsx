import React from 'react';
import { Logo } from './Logo';
import { IconSun, IconMoon, IconShield } from './Icons';

interface HeaderProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
  isProcessing?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  darkMode,
  onToggleDarkMode,
  isProcessing = false,
}) => {
  return (
    <header className="sticky top-0 z-30 w-full border-b border-neutral-200 dark:border-neutral-800 bg-[#fbfbfa]/95 dark:bg-[#101113]/95 backdrop-blur-xs transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        {/* Left: Brand Identity */}
        <div className="flex items-center gap-4">
          <Logo size="md" />
        </div>

        {/* Center: Live Privacy Telemetry */}
        <div className="hidden md:flex items-center gap-2 text-xs font-mono text-neutral-600 dark:text-neutral-400 px-2.5 py-1 rounded border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <IconShield size={13} className="text-neutral-500" />
          <span>PEMROSESAN LOKAL CLIENT-SIDE</span>
          {isProcessing && (
            <span className="text-[#0052ff] dark:text-[#3b82f6] font-semibold">· MEMPROSES</span>
          )}
        </div>

        {/* Right: Theme Toggle */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-label={darkMode ? 'Beralih ke mode terang' : 'Beralih ke mode gelap'}
            className="p-2 rounded-md border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052ff] cursor-pointer"
            title={darkMode ? 'Mode Terang' : 'Mode Gelap'}
          >
            {darkMode ? (
              <IconSun size={17} className="text-amber-400" />
            ) : (
              <IconMoon size={17} className="text-neutral-700" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
