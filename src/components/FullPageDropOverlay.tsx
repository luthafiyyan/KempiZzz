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
      className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center p-4 sm:p-8 transition-opacity duration-150 animate-fade-in"
    >
      <div className="absolute inset-0 bg-neutral-950/70 backdrop-blur-xs" />

      <div className="relative w-full h-full max-w-4xl max-h-[75vh] border-2 border-dashed border-[#0052ff] dark:border-[#3b82f6] rounded-lg flex flex-col items-center justify-center p-6 text-center bg-blue-950/30">
        <div className="w-16 h-16 rounded-md bg-[#0052ff] dark:bg-[#3b82f6] text-white flex items-center justify-center shadow-md mb-4">
          <IconUpload size={32} strokeWidth={2} />
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-1">
          Lepas file gambar di mana saja
        </h2>
        <p className="text-xs font-mono text-blue-200">
          JPG · PNG · WEBP · HEIC/HEIF
        </p>
      </div>
    </div>
  );
};
