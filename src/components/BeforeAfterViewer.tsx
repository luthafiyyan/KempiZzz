import React, { useState, useRef, useEffect, useCallback } from 'react';
import { ImageItem } from '../types';
import { formatBytes } from '../lib/formatBytes';
import { triggerFileDownload } from '../lib/zipBuilder';
import { IconDownload, IconX } from './Icons';

interface BeforeAfterViewerProps {
  item: ImageItem | null;
  onClose: () => void;
}

export const BeforeAfterViewer: React.FC<BeforeAfterViewerProps> = ({ item, onClose }) => {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage 0 - 100
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const clamped = Math.max(0, Math.min(rect.width, x));
    setSliderPosition((clamped / rect.width) * 100);
  }, []);

  const handleMouseDown = () => setIsDragging(true);
  const handleTouchStart = () => setIsDragging(true);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) updatePosition(e.clientX);
    };
    const handleTouchMove = (e: TouchEvent) => {
      if (isDragging && e.touches[0]) updatePosition(e.touches[0].clientX);
    };
    const handleEnd = () => setIsDragging(false);

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleEnd);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleEnd);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleEnd);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleEnd);
    };
  }, [isDragging, updatePosition]);

  if (!item) return null;

  const originalSrc = item.originalUrl;
  const compressedSrc = item.resultUrl || item.originalUrl;
  const isCompared = Boolean(item.resultUrl);

  const handleDownloadThis = () => {
    if (item.resultBlob && item.outputFileName) {
      triggerFileDownload(item.resultBlob, item.outputFileName);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-xs animate-fade-in">
      <div className="relative w-full max-w-4xl bg-white dark:bg-[#18191c] rounded-lg shadow-2xl overflow-hidden border border-neutral-300 dark:border-neutral-800 flex flex-col max-h-[92vh]">
        {/* Top Header */}
        <div className="px-4 py-3 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <h3 className="text-xs sm:text-sm font-bold text-neutral-900 dark:text-neutral-100 truncate">
              {item.name}
            </h3>
            <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400 font-mono mt-0.5">
              <span>Sebelum: {formatBytes(item.originalSize)}</span>
              {item.resultSize && (
                <>
                  <span className="text-neutral-300 dark:text-neutral-700">/</span>
                  <span className="font-semibold text-[#0052ff] dark:text-[#3b82f6]">
                    Sesudah: {formatBytes(item.resultSize)}
                  </span>
                  {item.savedPercentage !== undefined && item.savedPercentage > 0 && (
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                      (-{item.savedPercentage}%)
                    </span>
                  )}
                </>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {item.resultBlob && (
              <button
                type="button"
                onClick={handleDownloadThis}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono font-medium rounded bg-[#0052ff] dark:bg-[#3b82f6] text-white hover:opacity-90 transition-opacity cursor-pointer shadow-xs"
              >
                <IconDownload size={13} />
                <span className="hidden sm:inline">Unduh Hasil</span>
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup pratinjau"
              className="p-1.5 rounded text-neutral-500 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              <IconX size={18} />
            </button>
          </div>
        </div>

        {/* Viewer Area */}
        <div className="relative flex-1 bg-neutral-950 flex items-center justify-center overflow-hidden p-4 select-none min-h-[320px]">
          <div
            ref={containerRef}
            className="relative max-w-full max-h-[60vh] aspect-auto overflow-hidden rounded border border-neutral-800 shadow-inner cursor-ew-resize"
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
          >
            {/* Background: Compressed image (Sesudah) */}
            <img
              src={compressedSrc}
              alt="Hasil kompresi"
              className="block max-w-full max-h-[60vh] object-contain pointer-events-none"
              draggable={false}
            />

            {/* Foreground: Original image clipped by slider position (Sebelum) */}
            <div
              className="absolute inset-0 overflow-hidden pointer-events-none"
              style={{ width: `${sliderPosition}%` }}
            >
              <img
                src={originalSrc}
                alt="Gambar asli"
                className="absolute inset-0 max-w-none h-full object-contain pointer-events-none"
                style={{
                  width: containerRef.current ? `${containerRef.current.clientWidth}px` : '100%',
                }}
                draggable={false}
              />
            </div>

            {/* Split divider bar */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg pointer-events-none z-10"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-neutral-900 text-white border border-neutral-600 shadow-md flex items-center justify-center text-[10px] font-mono font-bold">
                ↔
              </div>
            </div>

            {/* Floating side badges */}
            <div className="absolute top-2.5 left-2.5 z-20 pointer-events-none">
              <span className="px-2 py-0.5 text-[10px] font-mono font-medium bg-black/75 text-white rounded border border-white/10">
                Sebelum ({formatBytes(item.originalSize)})
              </span>
            </div>

            <div className="absolute top-2.5 right-2.5 z-20 pointer-events-none">
              <span className="px-2 py-0.5 text-[10px] font-mono font-medium bg-blue-950/80 text-blue-200 rounded border border-blue-500/20">
                {isCompared ? `Sesudah (${formatBytes(item.resultSize || item.originalSize)})` : 'Belum Dikompres'}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom instructions */}
        <div className="px-4 py-2.5 border-t border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/90 flex flex-wrap items-center justify-between text-xs font-mono text-neutral-500 dark:text-neutral-400">
          <span>Geser garis pemisah untuk membandingkan piksel gambar</span>
          <button
            type="button"
            onClick={() => setSliderPosition(50)}
            className="px-2 py-0.5 rounded bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 hover:border-neutral-400 text-[11px] transition-colors cursor-pointer"
          >
            Reset Tengah (50%)
          </button>
        </div>
      </div>
    </div>
  );
};
