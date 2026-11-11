import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({ size = 'md' }) => {
  const containerSize =
    size === 'sm' ? 'w-7 h-7 text-xs' : size === 'lg' ? 'w-10 h-10 text-base' : 'w-8 h-8 text-sm';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`${containerSize} rounded-md bg-[#0052ff] dark:bg-[#3b82f6] text-white flex items-center justify-center font-mono font-bold shadow-xs shrink-0`}
        aria-hidden="true"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Caliper compression arrows mark */}
          <path d="M4 12h16" />
          <path d="M9 7l-5 5 5 5" />
          <path d="M15 7l5 5-5 5" />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span className="text-base font-bold tracking-tight text-neutral-900 dark:text-neutral-50 flex items-center gap-1.5">
          Kempi<span className="text-[#0052ff] dark:text-[#3b82f6]">Zzz</span>
          <span className="text-[10px] font-mono px-1 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-400 font-medium">
            LOCAL
          </span>
        </span>
      </div>
    </div>
  );
};
