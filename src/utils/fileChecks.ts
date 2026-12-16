export const MAX_FILE_SIZE_BYTES = 30 * 1024 * 1024; // 30 MB
export const ACCEPTED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const;

export interface FileValidationResult {
  valid: File[];
  errors: string[];
}

export function validateFiles(fileList: FileList | File[]): FileValidationResult {
  const valid: File[] = [];
  const errors: string[] = [];

  const files = Array.from(fileList);
  for (const file of files) {
    if (!ACCEPTED_MIME_TYPES.includes(file.type as (typeof ACCEPTED_MIME_TYPES)[number])) {
      errors.push(`${file.name} tidak didukung. Pakai JPG, PNG, atau WebP.`);
      continue;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      errors.push(`${file.name} terlalu besar. Maksimal 30 MB.`);
      continue;
    }

    valid.push(file);
  }

  return { valid, errors };
}
