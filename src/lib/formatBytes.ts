/**
 * Format bytes into human-readable string (B, KB, MB, GB).
 */
export function formatBytes(bytes: number, decimals = 1): string {
  if (!bytes || bytes <= 0) return '0 B';

  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['B', 'KB', 'MB', 'GB'];

  const i = Math.floor(Math.log(bytes) / Math.log(k));
  const idx = Math.min(i, sizes.length - 1);
  const value = bytes / Math.pow(k, idx);

  // Return clean decimal representation
  return `${parseFloat(value.toFixed(dm))} ${sizes[idx]}`;
}

/**
 * Calculate saved percentage between original and compressed size.
 */
export function calculateSavedPercentage(originalBytes: number, resultBytes: number): number {
  if (originalBytes <= 0) return 0;
  const diff = originalBytes - resultBytes;
  if (diff <= 0) return 0;
  return Math.round((diff / originalBytes) * 100);
}

/**
 * Sanitize a string to be completely safe as a file name.
 * Strips path traversal sequences (../, ..\), dangerous characters, and control characters.
 */
export function sanitizeFileName(name: string): string {
  if (!name) return 'file';
  let clean = name
    .replace(/\0/g, '')
    .replace(/\.\.[/\\]/g, '')
    .replace(/[/\\?%*:|"<>]/g, '_')
    .trim();

  clean = clean.replace(/^[./\\]+/, '');
  return clean || 'file';
}

/**
 * Generate output file name based on pattern and format extension.
 * Supported placeholder in pattern: {name}
 * Default pattern: '{name}_kempiZzz'
 */
export function generateOutputFileName(
  originalFileName: string,
  pattern: string,
  outputExtension: string
): string {
  const lastDot = originalFileName.lastIndexOf('.');
  const baseName = lastDot > 0 ? originalFileName.substring(0, lastDot) : originalFileName;
  const safeBaseName = sanitizeFileName(baseName);

  const patternClean = pattern && pattern.trim() ? pattern.trim() : '{name}_kempiZzz';
  let formatted = patternClean.replace(/\{name\}/g, safeBaseName);

  // Sanitize the entire resulting name to prevent Zip Slip / Path Traversal from custom pattern
  formatted = sanitizeFileName(formatted);

  if (!formatted) {
    formatted = `${safeBaseName}_kempiZzz`;
  }

  // Ensure clean extension
  const cleanExt = sanitizeFileName(outputExtension.replace(/^\./, '').toLowerCase());
  return `${formatted}.${cleanExt}`;
}

/**
 * Format current date into YYYYMMDD string.
 */
export function getFormattedDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}${month}${day}`;
}
