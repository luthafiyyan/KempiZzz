import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({ size = 'md' }) => {
  const heightClass =
    size === 'sm' ? 'h-6' : size === 'lg' ? 'h-9' : 'h-7 sm:h-7.5';

  return (
    <div className="inline-flex items-center select-none">
      {/* Light mode brand logo */}
      <img
        src="/logo.png"
        alt="KempiZzz Logo"
        className={`${heightClass} w-auto object-contain dark:hidden`}
      />
      {/* Dark mode brand logo */}
      <img
        src="/logo-dark.png"
        alt="KempiZzz Logo"
        className={`${heightClass} w-auto object-contain hidden dark:block`}
      />
    </div>
  );
};
