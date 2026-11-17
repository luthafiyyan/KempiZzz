import type { ImageItem } from '../types/index.ts';
import { getExifOrientation } from './exifOrientation.ts';

export const MAX_FILES_LIMIT = 200;
export const MAX_TOTAL_BYTES = 500 * 1024 * 1024; // 500 MB
export const MAX_DIMENSION_LIMIT = 16384; // 16K pixels per side
export const MAX_PIXELS_LIMIT = 64 * 1024 * 1024; // 64 Megapixels (~256 MB raw RGBA buffer)

export interface FileValidationResult {
  validFiles: File[];
  rejectedReason?: string;
}

/**
 * Check limits: max 200 files, total 500 MB
 */
export function validateBatchLimits(
  newFiles: File[],
  existingItems: ImageItem[]
): FileValidationResult {
  const currentCount = existingItems.length;
  const currentTotalSize = existingItems.reduce((acc, it) => acc + it.originalSize, 0);

  if (currentCount + newFiles.length > MAX_FILES_LIMIT) {
    const allowedCount = Math.max(0, MAX_FILES_LIMIT - currentCount);
    if (allowedCount === 0) {
      return {
        validFiles: [],
        rejectedReason: `Batas maksimal ${MAX_FILES_LIMIT} file telah tercapai. Hapus beberapa file terlebih dahulu.`,
      };
    }
    const truncated = newFiles.slice(0, allowedCount);
    return {
      validFiles: truncated,
      rejectedReason: `Hanya ${allowedCount} file yang ditambahkan untuk menjaga batas maksimal ${MAX_FILES_LIMIT} file.`,
    };
  }

  let runningSize = currentTotalSize;
  const accepted: File[] = [];
  let exceededSize = false;

  for (const file of newFiles) {
    if (runningSize + file.size > MAX_TOTAL_BYTES) {
      exceededSize = true;
      break;
    }
    runningSize += file.size;
    accepted.push(file);
  }

  if (exceededSize) {
    return {
      validFiles: accepted,
      rejectedReason: `Total ukuran file melampaui batas maksimal 500 MB. ${accepted.length} file berhasil ditambahkan.`,
    };
  }

  return { validFiles: accepted };
}

/**
 * Check if file is HEIC/HEIF
 */
export function isHeicFile(file: File | Blob, filename: string): boolean {
  const name = filename.toLowerCase();
  const type = file.type ? file.type.toLowerCase() : '';
  return (
    type === 'image/heic' ||
    type === 'image/heif' ||
    name.endsWith('.heic') ||
    name.endsWith('.heif')
  );
}

/**
 * Convert HEIC file to JPEG Blob using heic2any (lazy-loaded on demand)
 */
export async function convertHeicIfNeeded(
  file: File
): Promise<{ blob: Blob; mimeType: string; name: string }> {
  if (!isHeicFile(file, file.name)) {
    return { blob: file, mimeType: file.type || 'image/jpeg', name: file.name };
  }

  try {
    const heic2anyModule = await import('heic2any');
    const heic2anyFn = (heic2anyModule.default || heic2anyModule) as unknown as (options: {
      blob: Blob;
      toType: string;
      quality?: number;
    }) => Promise<Blob | Blob[]>;

    const conversionResult = await heic2anyFn({
      blob: file,
      toType: 'image/jpeg',
      quality: 0.95,
    });

    const resultBlob = Array.isArray(conversionResult) ? conversionResult[0] : conversionResult;
    const newName = file.name.replace(/\.(heic|heif)$/i, '.jpg');

    return {
      blob: resultBlob,
      mimeType: 'image/jpeg',
      name: newName,
    };
  } catch (err) {
    console.warn('Gagal mengonversi file HEIC:', err);
    throw new Error(`File HEIC "${file.name}" tidak dapat dikonversi: format tidak didukung.`);
  }
}

/**
 * Supported image extensions
 */
export const SUPPORTED_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp', '.heic', '.heif'];

/**
 * Check if a file is a supported image (JPG, PNG, WebP, HEIC/HEIF)
 * Handles empty MIME types which often occur with HEIC/HEIF files
 */
export function isSupportedImageFile(file: File): boolean {
  const name = file.name.toLowerCase();
  const hasValidExt = SUPPORTED_EXTENSIONS.some((ext) => name.endsWith(ext));
  if (hasValidExt) return true;

  const type = (file.type || '').toLowerCase();
  return (
    type === 'image/jpeg' ||
    type === 'image/jpg' ||
    type === 'image/png' ||
    type === 'image/webp' ||
    type === 'image/heic' ||
    type === 'image/heif'
  );
}

/**
 * Extract files recursively from DataTransfer (supporting folder drops)
 */
export async function extractFilesFromDataTransfer(
  dataTransfer: DataTransfer
): Promise<{ imageFiles: File[]; skippedCount: number }> {
  const items = dataTransfer.items;
  let allFiles: File[] = [];

  // Try webkitGetAsEntry for recursive folder traversal
  if (items && items.length > 0 && typeof items[0].webkitGetAsEntry === 'function') {
    const traverseEntry = async (entry: any): Promise<File[]> => {
      if (!entry) return [];
      if (entry.isFile) {
        return new Promise<File[]>((resolve) => {
          entry.file(
            (file: File) => resolve([file]),
            () => resolve([])
          );
        });
      }
      if (entry.isDirectory) {
        const dirReader = entry.createReader();
        const allDirEntries: any[] = [];

        const readAllEntries = (): Promise<void> => {
          return new Promise<void>((resolve) => {
            dirReader.readEntries(
              (results: any[]) => {
                if (results.length === 0) {
                  resolve();
                } else {
                  allDirEntries.push(...results);
                  readAllEntries().then(resolve);
                }
              },
              () => resolve()
            );
          });
        };

        await readAllEntries();
        const filesPromises = allDirEntries.map((e) => traverseEntry(e));
        const subFiles = await Promise.all(filesPromises);
        return subFiles.flat();
      }
      return [];
    };

    const topEntries: any[] = [];
    for (let i = 0; i < items.length; i++) {
      const entry = items[i].webkitGetAsEntry();
      if (entry) topEntries.push(entry);
    }

    if (topEntries.length > 0) {
      const results = await Promise.all(topEntries.map((e) => traverseEntry(e)));
      allFiles = results.flat();
    }
  }

  // Fallback to plain dataTransfer.files
  if (allFiles.length === 0 && dataTransfer.files && dataTransfer.files.length > 0) {
    allFiles = Array.from(dataTransfer.files);
  }

  const imageFiles: File[] = [];
  let skippedCount = 0;

  for (const f of allFiles) {
    if (isSupportedImageFile(f)) {
      imageFiles.push(f);
    } else {
      skippedCount++;
    }
  }

  return { imageFiles, skippedCount };
}

/**
 * Create an ImageItem from a File, extracting orientation, thumbnail, and dimensions.
 * Includes bounds checking against Decompression Bomb / Pixel Flood DoS.
 */
export async function processFileToImageItem(rawFile: File): Promise<ImageItem> {
  const { blob, mimeType, name } = await convertHeicIfNeeded(rawFile);
  const orientation = await getExifOrientation(blob);

  let originalUrl = '';
  try {
    originalUrl = URL.createObjectURL(blob);

    // Extract dimensions
    const dimensions = await new Promise<{ width: number; height: number }>((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        resolve({ width: img.naturalWidth, height: img.naturalHeight });
      };
      img.onerror = () => {
        reject(new Error(`Gagal memuat gambar "${name}": berkas rusak atau format tidak didukung.`));
      };
      img.src = originalUrl;
    });

    if (dimensions.width <= 0 || dimensions.height <= 0) {
      throw new Error(`Dimensi gambar "${name}" tidak valid.`);
    }

    // Guardrail against Decompression Bomb / Pixel Flood DoS
    if (
      dimensions.width > MAX_DIMENSION_LIMIT ||
      dimensions.height > MAX_DIMENSION_LIMIT ||
      dimensions.width * dimensions.height > MAX_PIXELS_LIMIT
    ) {
      throw new Error(
        `Dimensi gambar "${name}" terlalu besar (${dimensions.width}×${dimensions.height}px). Maksimal ${MAX_DIMENSION_LIMIT}px per sisi untuk mencegah kehabisan memori.`
      );
    }

    return {
      id: `${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
      file: blob instanceof File ? blob : new File([blob], name, { type: mimeType }),
      name,
      originalSize: blob.size,
      originalWidth: dimensions.width,
      originalHeight: dimensions.height,
      originalFormat: mimeType,
      originalUrl,
      thumbnailUrl: originalUrl,
      exifOrientation: orientation,
      status: 'idle',
      progress: 0,
    };
  } catch (err) {
    if (originalUrl) {
      URL.revokeObjectURL(originalUrl);
    }
    throw err;
  }
}
