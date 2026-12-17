function getExtensionFromMime(mimeType: string, originalName: string): string {
  const dotIndex = originalName.lastIndexOf('.');
  const originalExt = dotIndex !== -1 ? originalName.slice(dotIndex + 1).toLowerCase() : '';

  switch (mimeType) {
    case 'image/jpeg':
      return originalExt === 'jpeg' ? 'jpeg' : 'jpg';
    case 'image/png':
      return 'png';
    case 'image/webp':
      return 'webp';
    default:
      return originalExt || 'jpg';
  }
}

export function getOutputName(originalName: string, outputMimeType: string): string {
  const dotIndex = originalName.lastIndexOf('.');
  const baseName = dotIndex !== -1 ? originalName.slice(0, dotIndex) : originalName;
  const ext = getExtensionFromMime(outputMimeType, originalName);
  return `${baseName}_KempiZzzin.${ext}`;
}

export function dedupeFilename(filename: string, usedNames: Set<string>): string {
  const normalized = filename.toLowerCase();
  if (!usedNames.has(normalized)) {
    usedNames.add(normalized);
    return filename;
  }

  const dotIndex = filename.lastIndexOf('.');
  const base = dotIndex !== -1 ? filename.slice(0, dotIndex) : filename;
  const ext = dotIndex !== -1 ? filename.slice(dotIndex) : '';

  let counter = 2;
  while (true) {
    const candidate = `${base}-${counter}${ext}`;
    const candidateNormalized = candidate.toLowerCase();
    if (!usedNames.has(candidateNormalized)) {
      usedNames.add(candidateNormalized);
      return candidate;
    }
    counter += 1;
  }
}
