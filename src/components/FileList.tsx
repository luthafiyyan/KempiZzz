/*
 * FileList.tsx - Updated file list component with Agile Dashboard theme
 * Features: Queue management, search/filter, drag handles
 * Theme: Updated with neutral grays and blue accents
 */

import { FC } from "react";
import { FileItem } from "./FileItem";

interface FileListProps {
  /** Files in the compression queue */
  files: Array<{
    id: string;
    name: string;
    size: string;
    status: "pending" | "compressing" | "completed" | "error";
  }>;
  /** Remove file from queue */
  onRemove: (id: string) => void;
  /** Toggle all selection */
  onSelectAll: () => void;
  /** Selected file IDs */
  selectedIds: Set<string>;
  /** Toggle individual selection */
  onToggleSelect: (id: string) => void;
}

export const FileList: FC<FileListProps> = ({
  files,
  onRemove,
  onSelectAll,
  selectedIds,
  onToggleSelect,
}) => {
  const totalSize = files.reduce((sum, file) => sum + Number(file.size), 0);
  const selectedCount = selectedIds.size;

  return (
    <div className="space-y-3">
      {/* Header with stats */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm-items-center py-3 border-b border-border">
        <h3 className="text-sm font-medium text-foreground">
          Antrean Kompresi ({files.length} file)
        </h3>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span>{selectedCount} dipilih</span>
          <span>{totalSize} terpilih</span>
        </div>
      </div>

      {/* Empty state */}
      {files.length === 0 && (
        <div className="p-6 text-center text-gray-500">
          <p>Seret gambar ke sini atau klik untuk memilih</p>
        </div>
      )}

 {/* File items list */}
      {files.map((file) => (
        <FileItem
          key={file.id}
          file={file}
          onRemove={onRemove}
          selected={selectedIds.has(file.id)}
          onToggleSelect={onToggleSelect}
        />
      ))}
    </div>
  );
};