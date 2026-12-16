import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="border-b border-ink bg-surface">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2.5">
          {/* Geometric 3-bar spec-sheet mark with accent block */}
          <div
            className="flex h-5 w-5 flex-col justify-between py-0.5"
            aria-hidden="true"
          >
            <span className="block h-[2.5px] w-full bg-ink" />
            <div className="flex items-center gap-[2px]">
              <span className="block h-[2.5px] w-2 bg-accent" />
              <span className="block h-[2.5px] flex-1 bg-ink" />
            </div>
            <span className="block h-[2.5px] w-full bg-ink" />
          </div>
          <span className="text-lg font-bold tracking-tight text-ink">
            Kempi<span className="text-accent-text">Zzz</span>in
          </span>
        </div>

        <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
          <span className="hidden sm:inline">JALAN DI BROWSER · FOTO TIDAK DIUNGGAH</span>
          <span className="sm:hidden">100% DI BROWSER</span>
        </p>
      </div>
    </header>
  );
};
