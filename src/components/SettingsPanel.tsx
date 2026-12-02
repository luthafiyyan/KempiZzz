/*
 * SettingsPanel.tsx - Updated settings panel with Agile Dashboard theme
 * Features: Compression mode, format, resize options, dynamic naming
 * Theme: Blue-600 primary, Green-400 secondary, updated neutral grays
 */

import { FC } from "react";

interface SettingsPanelProps {
  /** Current compression mode */
  mode: "target-size" | "manual-quality";
  /** Current quality setting (0.40 - 0.92) */
  quality: number;
  /** Current output format */
  format: "jpeg" | "webp" | "png";
  /** Max width resize option */
  maxWidth: "1080p" | "1280p" | "1920p" | "2560p";
  /** Whether to preserve EXIF data */
  preserveExif: boolean;
  /** Callback for mode change */
  onModeChange: (mode: "target-size" | "manual-quality") => void;
  /** Callback for quality change */
  onQualityChange: (quality: number) => void;
  /** Callback for format change */
  onFormatChange: (format: "jpeg" | "webp" | "png") => void;
  /** Callback for max width change */
  onMaxWidthChange: (maxWidth: "1080p" | "1280p" | "1920p" | "2560p") => void;
  /** Callback for EXIF preservation change */
  onPreserveExifChange: (preserve: boolean) => void;
  /** Callback for naming pattern change */
  onPatternChange: (pattern: string) => void;
  /** Current naming pattern */
  currentPattern: string;
}

export const SettingsPanel: FC<SettingsPanelProps> = ({
  mode,
  quality,
  format,
  maxWidth,
  preserveExif,
  onModeChange,
  onQualityChange,
  onFormatChange,
  onMaxWidthChange,
  onPreserveExifChange,
  onPatternChange,
  currentPattern,
}) => {
  return (
    <div className="space-y-5">
      {/* Compression Mode */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">
          Mode Kompresi
        </label>
        <div className="flex space-x-3">
          <button
            onClick={() => onModeChange("target-size")}
            className={mode === "target-size"
              ? "flex-1 rounded-lg bg-blue-100 px-3 py-2 text-sm font-medium text-blue-600 border border-blue-200"
              : "flex-1 rounded-lg bg-white px-3 py-2 text-sm font-medium text-gray-600 border border-gray-300 hover:bg-gray-50"
            }
          >
            Target Ukuran
          </button>
          <button
            onClick={() => onModeChange("manual-quality")}
            className={mode === "manual-quality"
              ? "flex-1 rounded-lg bg-green-100 px-3 py-2 text-sm font-medium text-green-600 border border-green-200"
              : "flex-1 rounded-lg bg-white px-3 py-2 text-sm font-medium text-gray-600 border border-gray-300 hover:bg-gray-50"
            }
          >
            Kualitas Manual
          </button>
        </div>
      </div>

      {/* Quality Slider (Manual Quality Mode) */}
      {mode === "manual-quality" && (
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Kualitas ({quality.toFixed(2)})
          </label>
          <div className="w-full rounded-full h-2 bg-gray-200 overflow-hidden">
            <div
              className={`h-full rounded-lg bg-green-500 transition-colors ${quality > 0.66 ? "bg-yellow-500" : quality > 0.33 ? "bg-blue-500" : "bg-red-500"} w-full`}
              style={{ width: `${quality * 100}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>10%</span>
            <span>{((quality - 0.3) / 0.6 * 100).toFixed(0)}%</span>
            <span>100%</span>
          </div>
        </div>
      }}

      {/* Output Format */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">
          Format Output
        </label>
        <div className="flex space-x-3">
          <button
            onClick={() => onFormatChange("jpeg")}
            className={format === "jpeg"
              ? "rounded-lg bg-blue-100 px-3 py-2 text-sm font-medium text-blue-600 border border-blue-200"
              : "rounded-lg bg-white px-3 py-2 text-sm font-medium text-gray-600 border border-gray-300 hover:bg-gray-50"
            }
          >
            JPEG
          </button>
          <button
            onClick={() => onFormatChange("webp")}
            className={format === "webp"
              ? "rounded-lg bg-green-100 px-3 py-2 text-sm font-medium text-green-600 border border-green-200"
              : "rounded-lg bg-white px-3 py-2 text-sm font-medium text-gray-600 border border-gray-300 hover:bg-gray-50"
            }
          >
            WebP
          </button>
          <button
            onClick={() => onFormatChange("png")}
            className={format === "png"
              ? "rounded-lg bg-purple-100 px-3 py-2 text-sm font-medium text-purple-600 border border-purple-200"
              : "rounded-lg bg-white px-3 py-2 text-sm font-medium text-gray-600 border border-gray-300 hover:bg-gray-50"
            }
          >
            PNG
          </button>
        </div>
      </div>

      {/* Max Width Resize */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">
          Maksimal Lebar
        </label>
        <div className="flex space-x-3">
          <button
            onClick={() => onMaxWidthChange("1080p")}
            className={maxWidth === "1080p"
              ? "flex-1 rounded-lg bg-blue-100 px-3 py-2 text-sm font-medium text-blue-600 border border-blue-200"
              : "flex-1 rounded-lg bg-white px-3 py-2 text-sm font-medium text-gray-600 border border-gray-300 hover:bg-gray-50"
            }
          >
            1080p
          </button>
          <button
            onClick={() => onMaxWidthChange("1280p")}
            className={maxWidth === "1280p"
              ? "flex-1 rounded-lg bg-blue-100 px-3 py-2 text-sm font-medium text-blue-600 border border-blue-200"
              : "flex-1 rounded-lg bg-white px-3 py-2 text-sm font-medium text-gray-600 border border-gray-300 hover:bg-gray-50"
            }
          >
            1280p
          </button>
          <button
            onClick={() => onMaxWidthChange("1920p")}
            className={maxWidth === "1920p"
              ? "flex-1 rounded-lg bg-blue-100 px-3 py-2 text-sm font-medium text-blue-600 border border-blue-200"
              : "flex-1 rounded-lg bg-white px-3 py-2 text-sm font-medium text-gray-600 border border-gray-300 hover:bg-gray-50"
            }
          >
            1920p
          </button>
          <button
            onClick={() => onMaxWidthChange("2560p")}
            className={maxWidth === "2560p"
              ? "flex-1 rounded-lg bg-blue-100 px-3 py-2 text-sm font-medium text-blue-600 border border-blue-200"
              : "flex-1 rounded-lg bg-white px-3 py-2 text-sm font-medium text-gray-600 border border-gray-300 hover:bg-gray-50"
            }
          >
            2560p
          </button>
        </div>
      </div>

      {/* EXIF Preferences */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">
          Privasi Metadata EXIF
        </label>
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={preserveExif}
            onChange={(e) => onPreserveExifChange(e.target.checked)}
            className="rounded border-gray-300 focus:ring-blue-500 data-[state=checked]:bg-blue-100 data-[state=checked]:focus:ring-blue-500"
          />
          <span className="text-sm text-gray-600">
            Membersihkan data GPS/ tanggal jika dicek
          </span>
          <span 
            className="text-xs text-gray-400 capitalize"
            onClick={() => onPreserveExifChange(!preserveExif)}
          >
            {"+"}
          </span>
        </div>
      </div>

      {/* Dynamic Naming Pattern */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">
          Pola Nama File
        </label>
        <div className="relative">
          <input
            type="text"
            value={currentPattern}
            onChange={(e) => onPatternChange(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="{name}_kempiZzz"
            aria-label="Pola nama file"
          />
          <p className="text-xs text-gray-400 absolute right-3 top-1/2 -translate-y-1/2">
            Placeholder: {currentPattern}
          </p>
        </div>
      </div>
    </div>
  );
};