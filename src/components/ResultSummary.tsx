/*
 * ResultSummary.tsx - Updated result summary component
 * Features: Before/after comparison, batch download, download statistics
 * Theme: Blue-600 primary, green-400 for success, updated neutrals
 */

import { FC } from "react";

interface ResultSummaryProps {
  /** Original total size */
  originalSize: string;
  /** Compressed total size */
  compressedSize: string;
  /** Number of files processed */
  fileCount: number;
  /** Download available */
  canDownload: boolean;
  /** Download handler */
  onDownloadAll: () => void;
  /** Before/after comparison data */
  comparisonData?: {
    originalResolution: string;
    compressedResolution: string;
    originalBytes: number;
    compressedBytes: number;
  };
}

export const ResultSummary: FC<ResultSummaryProps> = ({
  originalSize,
  compressedSize,
  fileCount,
  canDownload,
  onDownloadAll,
  comparisonData,
}) => {
  const savedBytes = Number(originalSize.replace(/[^\d]/g, "")) - Number(compressedSize.replace(/[^\d]/g, ""));
  const savedPercent = ((Number(originalSize.replace(/[^\d]/g, "")) - Number(compressedSize.replace(/[^\d]/g, ""))) / Number(originalSize.replace(/[^\d]/g, "")) * 100).toFixed(1);

  return (
    <div className="p-4 rounded-lg border border-border bg-card">
      {/* Summary stats */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-sm text-gray-500">Total File</p>
          <p className="text-lg font-medium">{fileCount}</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Ukuran Asli</p>
          <p className="text-lg font-medium">{originalSize}</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Setelah Kompresi</p>
          <p className="text-lg font-medium">{compressedSize}</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Dihemat</p>
          <p className="text-lg font-medium text-green-600">{savedBytes > 0 ? `+${savedBytes > 1024 ? (savedBytes / 1024).toFixed(1) + " MB" : savedBytes} KB` : "0 B"}</p>
        </div>
      </div>

      {/* Progress bar for overall compression */}
      <div className="h-2 rounded-full bg-gray-200 overflow-hidden mb-4">
        <div
          className={`h-full rounded-lg bg-green-500 transition-colors ${savedBytes > 0 ? `width: ${Math.min((100 - (savedBytes / Number(originalSize.replace(/[^\d]/g, "")) * 100) + 100, 100)}%` : "width: 0%`}`}
        />
      </div>

      {/* Before/After comparison preview */}
      {comparisonData && (
        <div className="mt-4 pt-4 border-t border-border">
          <h4 className="text-xs text-gray-500 uppercase tracking-wider mb-2">Perbandingan Visual</h4>
          <div className="flex gap-2">
            <div 
              className="flex-1 rounded-lg bg-gray-100 h-24"
              style={{ backgroundImage: `url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='120'><rect width='200' height='120' fill='%23gray-300'/%></svg>`) }}}
            />
            <div 
              className="flex-1 rounded-lg bg-gray-100 h-24"
              style={{ backgroundImage: `url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='120'><rect width='200' height='120' fill='%23green-300'/%></svg>`) }}}
            />
          </div>
          <p className="text-xs text-center text-gray-500 mt-2">Slide untuk perbandingan</p>
        </div>
      )}

      {/* Download action */}
      {canDownload && (
        <div className="mt-4 pt-4 border-t border-border">
          <button
            onClick={onDownloadAll}
            className="w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            disabled={fileCount === 0}
          >
            {fileCount > 0 ? `Unduh ZIP (${fileCount} file)` : "Tidak ada file"}
          </button>
        </div>
      )}
    </div>
  );
};