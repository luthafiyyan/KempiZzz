/*
 * FileItem.tsx - Updated individual file item component
 * Features: File card with status, remove button, selection toggle
 * Theme: Blue-600 primary, green for completed, gray for others
 */

import { FC } from "react";

interface FileItemProps {
  /** File data */
  file: {
    id: string;
    name: string;
    size: string;
    status: "pending" | "compressing" | "completed" | "error";
  };
  /** Remove this file from queue */
  onRemove: (id: string) => void;
  /** Whether this file is selected */
  selected: boolean;
  /** Toggle selection */
  onToggleSelect: (id: string) => void;
}

export const FileItem: FC<FileItemProps> = ({
  file,
  onRemove,
  selected,
  onToggleSelect,
}) => {
  const statusColors: Record<string, string> = {
    pending: "gray",
    compressing: "blue",
    completed: "green",
    error: "red",
  };

  const statusBgColors: Record<string, string> = {
    pending: "gray-100",
    compressing: "blue-50",
    completed: "green-100",
    error: "red-100",
  };

  const statusTextColors: Record<string, string> = {
    pending: "gray-500",
    compressing: "blue-600",
    completed: "green-600",
    error: "red-600",
  };

  const statusIcon: Record<string, string> = {
    pending: "clock",
    compressing: "loader",
    completed: "check",
    error: "alert-circle",
  };

  return (
    <div
      className={`flex items-center gap-3 rounded-lg border border-gray-200 p-3 hover:bg-gray-50 transition-colors ${selected ? "bg-blue-50 border-blue-500" : ""}`}
    >
      {/* Selection checkbox */}
      <div className="w-4 h-4 rounded bg-white flex items-center justify-center cursor-pointer select-none">
        <svg
          className={`w-3 h-3 text-gray-400 ${selected ? "text-blue-600" : ""} fill-current`}
          viewBox="0 0 24 24"
        >
          <path d="M9 5l7 7-2 2" />
        </svg>
      </div>

      {/* File info */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground truncate" title={file.name}>
          {file.name}
        </p>
        <p className="text-xs text-gray-400">{file.size}</p>
      </div>

      {/* Status badge */}
      <span 
        className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${statusColors[file.status]}-${statusBgColors[file.status]}-200 ${statusTextColors[file.status]}`}
      >
        {file.status === "completed" && "Selesai"}
        {file.status === "compressing" && "Kompresi"}
        {file.status === "pending" && "Menunggu"}
        {file.status === "error" && "Error"}
      </span>

      {/* Remove button */}
      <button
        onClick={() => onRemove(file.id)}
        className="ml-3 rounded-lg p-1.5 hover:bg-gray-100 transition-colors"
        aria-label="Hapus dari antrean"
        title="Hapus dari antrean"
      >
        <svg
          className="w-4 h-4 text-gray-400"
          viewBox="0 0 24 24"
        >
          <path
            d="M3 6h18v2H3V6zm0 4h18v2H3v-2zm0 4h18v2H3v-2z"
          />
        </svg>
      </button>
    </div>
  );
};