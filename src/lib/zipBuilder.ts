import { zip, Zippable } from 'fflate';
import { ImageItem } from '../types';
import { getFormattedDate, sanitizeFileName } from './formatBytes';

/**
 * Handle duplicate filenames inside ZIP archive by appending -1, -2, etc.
 */
export function deduplicateFileName(
  filename: string,
  usedNames: Set<string>
): string {
  if (!usedNames.has(filename)) {
    usedNames.add(filename);
    return filename;
  }

  const lastDot = filename.lastIndexOf('.');
  const baseName = lastDot > 0 ? filename.substring(0, lastDot) : filename;
  const ext = lastDot > 0 ? filename.substring(lastDot) : '';

  let counter = 1;
  let candidate = `${baseName}-${counter}${ext}`;
  while (usedNames.has(candidate)) {
    counter++;
    candidate = `${baseName}-${counter}${ext}`;
  }

  usedNames.add(candidate);
  return candidate;
}

/**
 * Build a ZIP blob from completed image items using fflate.
 */
export async function createBatchZip(
  items: ImageItem[],
  onProgress?: (progress: number) => void
): Promise<{ zipBlob: Blob; zipFileName: string }> {
  const eligibleItems = items.filter(
    (item) => (item.status === 'completed' || item.status === 'optimal' || item.status === 'target_not_reached') && item.resultBlob
  );

  if (eligibleItems.length === 0) {
    throw new Error('Tidak ada file hasil kompresi yang dapat dimasukkan ke dalam ZIP.');
  }

  const zippable: Zippable = {};
  const usedNames = new Set<string>();

  const total = eligibleItems.length;
  for (let i = 0; i < total; i++) {
    const item = eligibleItems[i];
    const rawName = sanitizeFileName(item.outputFileName || item.name);
    const finalName = deduplicateFileName(rawName, usedNames);

    const buffer = await item.resultBlob!.arrayBuffer();
    zippable[finalName] = new Uint8Array(buffer);

    onProgress?.(Math.round(((i + 1) / total) * 50));
  }

  onProgress?.(60);

  // Compress into ZIP using fflate
  const zipData = await new Promise<Uint8Array>((resolve, reject) => {
    zip(zippable, { level: 0 }, (err, data) => {
      // level: 0 is uncompressed store since images (jpeg/webp/png) are already compressed
      if (err) {
        reject(err);
      } else {
        resolve(data);
      }
    });
  });

  onProgress?.(100);

  const zipBlob = new Blob([zipData as unknown as BlobPart], { type: 'application/zip' });
  const dateStr = getFormattedDate();
  const zipFileName = `KempiZzz_${dateStr}.zip`;

  return { zipBlob, zipFileName };
}

/**
 * Trigger browser file download for a Blob.
 */
export function triggerFileDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
