import React from 'react';
import { IconUpload } from './Icons';

interface FullPageDropOverlayProps {
  isVisible: boolean;
}

export const FullPageDropOverlay: React.FC<FullPageDropOverlayProps> = ({ isVisible }) => {
  if (!isVisible) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center p-4 sm:p-8 transition-opacity duration-150"
    >
      <div className="absolute inset-0 bg-[#101113]/80 backdrop-blur-sm" />

      <div className="relative w-full h-full max-w-3xl max-h-[70vh] border-2 border-dashed border-[#0052ff] dark:border-[#3b82f6] rounded-xl flex flex-col items-center justify-center p-6 text-center bg-white/5 dark:bg-black/30">
        <div className="w-16 h-16 rounded-xl bg-[#0052ff] dark:bg-[#3b82f6] text-white flex items-center justify-center shadow-lg mb-4">
          <IconUpload size={30} strokeWidth={2} />
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-1.5">
          Lepas file gambar di mana saja
        </h2>
        <p className="text-xs sm:text-sm font-mono text-[#f4f4f6]/80">
          JPG · PNG · WEBP · HEIC / HEIF
        </p>
      </div>
    </div>
  );
};
