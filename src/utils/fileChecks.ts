export const MAX_FILE_SIZE_BYTES = 30 * 1024 * 1024; // 30 MB
export const ACCEPTED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const;

export interface FileValidationResult {
  valid: File[];
  errors: string[];
}

function normalizeMime(file: File): string | null {
  if (file.type === 'image/jpg') return 'image/jpeg';
  if (ACCEPTED_MIME_TYPES.includes(file.type as (typeof ACCEPTED_MIME_TYPES)[number])) {
    return file.type;
  }
  const lower = file.name.toLowerCase();
  if (lower.endsWith('.jpg') || lower.endsWith('.jpeg')) return 'image/jpeg';
  if (lower.endsWith('.png')) return 'image/png';
  if (lower.endsWith('.webp')) return 'image/webp';
  return null;
}

export function validateFiles(fileList: FileList | File[]): FileValidationResult {
  const valid: File[] = [];
  const errors: string[] = [];

  const files = Array.from(fileList);
  for (const file of files) {
    const normalized = normalizeMime(file);
    if (!normalized) {
      errors.push(`${file.name} tidak didukung. Gunakan JPG, PNG, atau WebP.`);
      continue;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      errors.push(`${file.name} melebihi batas ukuran 30 MB.`);
      continue;
    }

    if (file.type !== normalized) {
      valid.push(new File([file], file.name, { type: normalized, lastModified: file.lastModified }));
    } else {
      valid.push(file);
    }
  }

  return { valid, errors };
}
