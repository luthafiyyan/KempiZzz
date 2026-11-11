export type OutputFormat = 'original' | 'image/jpeg' | 'image/webp';

export type CompressionMode = 'target' | 'manual';

export interface CompressionSettings {
  mode: CompressionMode;
  targetSizeValue: number; // e.g. 200
  targetSizeUnit: 'KB' | 'MB';
  manualQuality: number; // 0.1 - 1.0 (10% - 100%)
  enableResize: boolean;
  maxWidth: number; // e.g. 1920
  outputFormat: OutputFormat;
  preserveExif: boolean;
  filenamePattern: string; // e.g. '{name}_kempiZzz'
}

export type FileStatus =
  | 'idle' // Menunggu
  | 'processing' // Memproses
  | 'completed' // Selesai
  | 'optimal' // Sudah optimal
  | 'target_not_reached' // Tidak mencapai target
  | 'error'; // Gagal

export interface ImageItem {
  id: string;
  file: File;
  name: string;
  originalSize: number;
  originalWidth: number;
  originalHeight: number;
  originalFormat: string; // MIME type: image/jpeg, image/png, image/webp, image/heic
  originalUrl: string;
  thumbnailUrl: string;
  exifOrientation: number; // 1-8

  // Compression result
  status: FileStatus;
  progress: number; // 0 - 100
  statusMessage?: string;
  resultBlob?: Blob;
  resultUrl?: string;
  resultSize?: number;
  resultWidth?: number;
  resultHeight?: number;
  resultFormat?: string;
  outputFileName?: string;
  savedPercentage?: number;
  error?: string;
}

export interface CompressionSummary {
  totalFiles: number;
  processedFiles: number;
  completedFiles: number;
  failedFiles: number;
  totalOriginalSize: number;
  totalResultSize: number;
  totalSavedBytes: number;
  totalSavedPercentage: number;
}
