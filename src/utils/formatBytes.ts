const ONE_MB = 1024 * 1024;

export function formatBytes(bytes: number): string {
  if (bytes <= 0) return '0 B';
  if (bytes < 1024) {
    return `${Math.round(bytes)} B`;
  }
  if (bytes < ONE_MB) {
    const kb = Math.round(bytes / 1024);
    return `${kb} KB`;
  }
  const mb = bytes / ONE_MB;
  return `${mb.toFixed(1).replace('.', ',')} MB`;
}

export function formatSavedPercent(originalSize: number, compressedSize: number): string {
  if (originalSize <= 0) return '0%';
  const saved = Math.round(((originalSize - compressedSize) / originalSize) * 100);
  if (saved <= 0) return '0%';
  return `-${saved}%`;
}
