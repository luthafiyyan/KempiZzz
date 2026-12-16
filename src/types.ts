export type PhotoStatus = 'queued' | 'processing' | 'done' | 'optimal' | 'failed';

export type MaxWidthOption = 'original' | 3840 | 1920 | 1280 | 800;

export type OutputFormat = 'same' | 'image/jpeg' | 'image/webp';

export interface CompressionSettings {
  quality: number;
  maxWidth: MaxWidthOption;
  format: OutputFormat;
  targetSizeKB: number | null;
}

export interface Dimensions {
  width: number;
  height: number;
}

export interface PhotoItem {
  id: string;
  file: File;
  name: string;
  mimeType: string;
  originalSize: number;
  originalUrl: string;
  originalDimensions: Dimensions | null;
  compressedBlob: Blob | null;
  compressedSize: number | null;
  compressedUrl: string | null;
  compressedDimensions: Dimensions | null;
  compressedMimeType: string | null;
  status: PhotoStatus;
  progress: number;
  error?: string;
}
