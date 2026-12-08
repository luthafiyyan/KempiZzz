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

  // Reset slider to center when opening a different image
  useEffect(() => {
    setSliderPosition(50);
  }, [item?.id]);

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
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="before-after-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm"
    >
      <div className="relative w-full max-w-4xl bg-white dark:bg-[#18191c] rounded-xl shadow-2xl overflow-hidden border border-[#e4e4e1] dark:border-[#282a2e] flex flex-col max-h-[92dvh]">
        {/* Top Header */}
        <div className="px-4 py-3 sm:py-3.5 border-b border-[#e4e4e1] dark:border-[#282a2e] flex items-center justify-between gap-4">
          <div className="min-w-0">
            <h3 id="before-after-title" className="text-sm sm:text-base font-semibold text-[#111214] dark:text-[#f4f4f6] truncate">
              {item.name}
            </h3>
            <div className="flex items-center gap-2 text-xs text-[#585a5e] dark:text-[#96989e] font-mono mt-0.5">
              <span>Sebelum: {formatBytes(item.originalSize)}</span>
              {item.resultSize && (
                <>
                  <span className="text-[#8a8d94] dark:text-[#63656c]">/</span>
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
                aria-label={`Unduh hasil kompresi ${item.outputFileName || item.name}`}
                className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono font-semibold rounded-md bg-[#0052ff] dark:bg-[#3b82f6] text-white hover:opacity-90 transition-opacity shadow-xs"
              >
                <IconDownload size={14} />
                <span className="hidden sm:inline">Unduh Hasil</span>
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup pratinjau perbandingan"
              className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-md text-[#585a5e] hover:text-[#111214] dark:text-[#96989e] dark:hover:text-[#f4f4f6] hover:bg-[#f2f2f0] dark:hover:bg-[#202124] transition-colors"
            >
              <IconX size={18} strokeWidth={2} />
            </button>
          </div>
        </div>

        {/* Viewer Area */}
        <div className="relative flex-1 bg-[#101113] flex items-center justify-center overflow-hidden p-3 sm:p-5 select-none min-h-[300px]">
          <div
            ref={containerRef}
            className="relative max-w-full max-h-[60dvh] aspect-auto overflow-hidden rounded-lg border border-[#282a2e] shadow-inner cursor-ew-resize"
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
          >
            {/* Background: Compressed image (Sesudah) */}
            <img
              src={compressedSrc}
              alt="Hasil kompresi"
              className="block max-w-full max-h-[60dvh] object-contain pointer-events-none"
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

            {/* Split divider bar with touch-accessible 44px handle */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg pointer-events-none z-10"
              style={{ left: `${sliderPosition}%` }}
            >
              <div
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 flex items-center justify-center pointer-events-auto cursor-ew-resize"
                title="Tarik ke kiri atau kanan untuk membandingkan"
              >
                <div className="w-7 h-7 rounded-full bg-[#111214] text-white border-2 border-white shadow-lg flex items-center justify-center text-[10px] font-mono font-bold">
                  ↔
                </div>
              </div>
            </div>

            {/* Floating side badges */}
            <div className="absolute top-3 left-3 z-20 pointer-events-none">
              <span className="px-2 py-1 text-[11px] font-mono font-medium bg-black/80 text-white rounded-md border border-white/10 shadow-xs">
                Sebelum ({formatBytes(item.originalSize)})
              </span>
            </div>

            <div className="absolute top-3 right-3 z-20 pointer-events-none">
              <span className="px-2 py-1 text-[11px] font-mono font-medium bg-[#0052ff]/80 text-white rounded-md border border-white/10 shadow-xs">
                {isCompared ? `Sesudah (${formatBytes(item.resultSize || item.originalSize)})` : 'Belum Dikompres'}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom instructions */}
        <div className="px-4 py-3 border-t border-[#e4e4e1] dark:border-[#282a2e] bg-[#f9f9f8] dark:bg-[#101113] flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#585a5e] dark:text-[#96989e]">
          <span>Geser pembatas vertikal untuk membandingkan kualitas piksel</span>
          <button
            type="button"
            onClick={() => setSliderPosition(50)}
            className="min-h-[32px] px-3 py-1 rounded-md bg-white dark:bg-[#18191c] border border-[#e4e4e1] dark:border-[#282a2e] hover:border-[#111214] dark:hover:border-white text-xs transition-colors"
          >
            Reset Posisi (50%)
          </button>
        </div>
      </div>
    </div>
  );
};
