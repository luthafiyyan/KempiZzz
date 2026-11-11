import React from 'react';
import { Logo } from './Logo';
import { IconSun, IconMoon } from './Icons';

interface HeaderProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
  isProcessing?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  darkMode,
  onToggleDarkMode,
}) => {
  return (
    <header className="sticky top-0 z-30 w-full border-b border-[#e4e4e1] dark:border-[#282a2e] bg-[#f9f9f8]/90 dark:bg-[#101113]/90 backdrop-blur-md transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        {/* Left: Brand Identity & Product Tagline */}
        <div className="flex items-center gap-3">
          <Logo size="md" />
          <span className="hidden sm:inline-block h-3.5 w-px bg-[#e4e4e1] dark:bg-[#282a2e]" aria-hidden="true" />
          <span className="hidden sm:inline-block text-[11px] font-mono text-[#585a5e] dark:text-[#96989e]">
            Studio Kompresi Presisi
          </span>
        </div>

        {/* Right: Engine Indicator & Theme Toggle */}
        <div className="flex items-center gap-2.5">
          <div className="hidden xs:flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-mono bg-[#f2f2f0] dark:bg-[#202124] text-[#585a5e] dark:text-[#96989e] border border-[#e4e4e1] dark:border-[#282a2e]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span>Web Worker Client-side</span>
          </div>

          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-label={darkMode ? 'Beralih ke mode terang' : 'Beralih ke mode gelap'}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-md border border-[#e4e4e1] dark:border-[#282a2e] bg-white dark:bg-[#18191c] text-[#111214] dark:text-[#f4f4f6] hover:bg-[#f2f2f0] dark:hover:bg-[#202124] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052ff] dark:focus-visible:ring-[#3b82f6]"
            title={darkMode ? 'Mode Terang' : 'Mode Gelap'}
          >
            {darkMode ? (
              <IconSun size={17} className="text-amber-400" />
            ) : (
              <IconMoon size={17} className="text-[#585a5e]" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
