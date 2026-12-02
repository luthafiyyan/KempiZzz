/*
 * BeforeAfterViewer.tsx - Updated before/after comparison viewer
 * Features: Interactive slider for comparing original vs compressed images
 * Theme: Updated with Agile Dashboard color palette
 */

import { FC, useState } from "react";

interface BeforeAfterViewerProps {
  originalWidth: number;
  originalHeight: number;
  compressedWidth: number;
  compressedHeight: number;
  originalSize: string;
  compressedSize: string;
  onDownload?: () => void;
}

export const BeforeAfterViewer: FC<BeforeAfterViewerProps> = ({
  originalWidth,
  originalHeight,
  compressedWidth,
  compressedHeight,
  originalSize,
  compressedSize,
  onDownload,
}) => {
  const [sliderPosition, setSliderPosition] = useState(50);

  return (
    <div className="space-y-4">
      {/* Slider header with status info */}
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-sm text-gray-500">Asli</p>
          <p className="text-lg font-medium">{originalWidth} × {originalHeight}</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Kompresi</p>
          <p className="text-lg font-medium">{compressedWidth} × {compressedHeight}</p>
        </div>
      </div>

      {/* Size comparison */}
      <div className="flex justify-between items-baseline mb-4 text-sm">
        <span>Ukuran Asli: <span className="font-medium">{originalSize}</span></span>
        <span>Ukuran Hasil: <span className="font-medium text-green-600">{compressedSize}</span></span>
      </div>

      {/* Before/After slider container */}
      <div className="relative h-64 rounded-lg overflow-hidden bg-gray-50 border border-border">
        {/* Simulated before/after images */}
        <div className="absolute inset-0 bg-gradient-to-r from-gray-300 to-gray-100">
          {/* Left half: original, right half: compressed */}
          <div 
            className={`absolute top-0 bottom-0 w-1/2 ${sliderPosition <= 50 ? "bg-blue-500" : ""} transition-colors ease-in-out`}
            style={{ left: sliderPosition <= 50 ? `calc(${sliderPosition}% - 1px)` : "0" }}
          />
          <div 
            className={`absolute top-0 bottom-0 w-1/2 ${sliderPosition > 50 ? "bg-green-500" : ""} transition-colors ease-in-out`}
            style={{ left: sliderPosition > 50 ? `calc(${sliderPosition}% - 1px)` : "100%" }}
          />
        </div>

        {/* Slider handle */}
        <div 
          className="absolute top-0 bottom-0 w-px ${sliderPosition <= 50 ? "bg-blue-600" : "bg-green-600"}"
          style={{ left: `${sliderPosition}%` }}
        />
        
        {/* Slider track */}
        <div 
          className="absolute top-0 bottom-0 w-full pointer-events-none"
          style={{ left: `${sliderPosition}%` }}
        >
          <div 
            className="absolute -top-1/2 -w-6 -translate-x-1/2 rounded-full bg-white p-1 shadow"
            onClick={() => setSliderPosition(50)}
            aria-label="Reset slider"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path className="stroke-2" d="M8 12l4 4L16 8M12 4l-8 8 8 8" />
            </svg>
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex gap-3 pt-4">
        <button 
          className="flex-1 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          onClick={onDownload}
          disabled={!onDownload}
        >
          Unduh Semua
        </button>
        <button 
          className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-gray-700 border border-gray-300 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-300 focus:ring-offset-2"
          onClick={() => setSliderPosition(50)}
        >
          Reset
        </button>
      </div>
    </div>
  );
};