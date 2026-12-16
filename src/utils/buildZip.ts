import JSZip from 'jszip';
import type { PhotoItem } from '../types';
import { dedupeFilename, getOutputName } from './outputName';

export async function buildZip(items: PhotoItem[]): Promise<Blob> {
  const zip = new JSZip();
  const usedNames = new Set<string>();

  const downloadable = items.filter(
    (item) =>
      (item.status === 'done' || item.status === 'optimal') &&
      item.compressedBlob !== null
  );

  for (const item of downloadable) {
    const mime = item.compressedMimeType || item.mimeType;
    const rawName = getOutputName(item.name, mime);
    const uniqueName = dedupeFilename(rawName, usedNames);
    zip.file(uniqueName, item.compressedBlob!);
  }

  return zip.generateAsync({ type: 'blob' });
}
