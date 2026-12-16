import imageCompression from 'browser-image-compression';

export interface TargetCompressOptions {
  targetBytes: number;
  targetMime: string;
  maxWidthOrHeight?: number;
  initialQuality: number;
  signal?: AbortSignal;
  onProgress?: (progress: number) => void;
}

function canvasToBlob(canvas: HTMLCanvasElement, mime: string, quality: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve(blob);
        } else {
          reject(new Error('Gagal mengonversi gambar dari kanvas'));
        }
      },
      mime,
      quality
    );
  });
}

async function decodeToCanvas(blob: Blob): Promise<HTMLCanvasElement> {
  if (typeof createImageBitmap === 'function') {
    try {
      const bitmap = await createImageBitmap(blob);
      const canvas = document.createElement('canvas');
      canvas.width = bitmap.width;
      canvas.height = bitmap.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        bitmap.close();
        throw new Error('Konteks kanvas tidak tersedia');
      }
      ctx.drawImage(bitmap, 0, 0);
      bitmap.close();
      return canvas;
    } catch {
      // Fallback to HTMLImageElement
    }
  }

  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext('2d');
      URL.revokeObjectURL(url);
      if (!ctx) {
        reject(new Error('Konteks kanvas tidak tersedia'));
        return;
      }
      ctx.drawImage(img, 0, 0);
      resolve(canvas);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Gagal membaca gambar'));
    };
    img.src = url;
  });
}

function resizeCanvas(source: HTMLCanvasElement, scale: number): HTMLCanvasElement {
  const targetWidth = Math.max(32, Math.round(source.width * scale));
  const targetHeight = Math.max(32, Math.round(source.height * scale));
  const canvas = document.createElement('canvas');
  canvas.width = targetWidth;
  canvas.height = targetHeight;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(source, 0, 0, targetWidth, targetHeight);
  }
  return canvas;
}

function checkAborted(signal?: AbortSignal) {
  if (signal?.aborted) {
    throw new DOMException('Aborted', 'AbortError');
  }
}

export async function compressToTargetSize(
  file: File,
  options: TargetCompressOptions
): Promise<Blob> {
  const { targetBytes, targetMime, maxWidthOrHeight, initialQuality, signal, onProgress } = options;

  checkAborted(signal);
  onProgress?.(10);

  // Step 1: Normalize EXIF orientation, strip metadata, and apply maxWidthOrHeight once
  const prepOptions = {
    useWebWorker: true,
    initialQuality: Math.min(0.92, Math.max(0.1, initialQuality)),
    maxWidthOrHeight,
    maxSizeMB: Number.POSITIVE_INFINITY,
    fileType: targetMime,
    signal,
    preserveExif: false,
    onProgress: (p: number) => onProgress?.(Math.min(35, Math.round(p * 0.35))),
  };

  let baseBlob: Blob;
  try {
    baseBlob = await imageCompression(file, prepOptions);
  } catch (err) {
    if (signal?.aborted) throw err;
    baseBlob = await imageCompression(file, { ...prepOptions, useWebWorker: false });
  }

  checkAborted(signal);
  if (baseBlob.size <= targetBytes) {
    onProgress?.(100);
    return baseBlob;
  }

  onProgress?.(40);
  const baseCanvas = await decodeToCanvas(baseBlob);
  try {
    checkAborted(signal);

    let isLossy = targetMime === 'image/jpeg' || targetMime === 'image/webp';
    let bestBlob: Blob = baseBlob;

    if (isLossy) {
      const minQ = 0.08;
      const maxQ = Math.min(0.92, Math.max(0.2, initialQuality));
      const lowestAtFullRes = await canvasToBlob(baseCanvas, targetMime, minQ);
      checkAborted(signal);

      if (lowestAtFullRes.type && lowestAtFullRes.type !== targetMime && lowestAtFullRes.type === 'image/png') {
        isLossy = false;
      }

      if (lowestAtFullRes.size <= targetBytes) {
        if (!isLossy) {
          onProgress?.(100);
          return lowestAtFullRes;
        }
        let lo = minQ;
        let hi = maxQ;
        bestBlob = lowestAtFullRes;

        for (let i = 0; i < 7; i += 1) {
          checkAborted(signal);
          const mid = (lo + hi) / 2;
          const candidate = await canvasToBlob(baseCanvas, targetMime, mid);
          onProgress?.(45 + Math.round(((i + 1) / 7) * 50));
          if (candidate.size <= targetBytes) {
            bestBlob = candidate;
            lo = mid;
          } else {
            hi = mid;
          }
        }

        onProgress?.(100);
        return bestBlob;
      }

      if (lowestAtFullRes.size < bestBlob.size) {
        bestBlob = lowestAtFullRes;
      }
    }

    let scale = 0.85;
    for (let step = 0; step < 18; step += 1) {
      checkAborted(signal);
      const scaledCanvas = resizeCanvas(baseCanvas, scale);
      try {
        const testQuality = isLossy ? 0.5 : 0.9;
        let candidate = await canvasToBlob(scaledCanvas, targetMime, testQuality);

        if (candidate.size > targetBytes && isLossy) {
          candidate = await canvasToBlob(scaledCanvas, targetMime, 0.12);
        }

        if (candidate.size < bestBlob.size) {
          bestBlob = candidate;
        }

        onProgress?.(Math.min(95, 50 + Math.round((step / 18) * 45)));

        if (candidate.size <= targetBytes) {
          if (isLossy) {
            let lo = 0.12;
            let hi = 0.85;
            let refined = candidate;
            for (let i = 0; i < 5; i += 1) {
              checkAborted(signal);
              const mid = (lo + hi) / 2;
              const tryBlob = await canvasToBlob(scaledCanvas, targetMime, mid);
              if (tryBlob.size <= targetBytes) {
                refined = tryBlob;
                lo = mid;
              } else {
                hi = mid;
              }
            }
            bestBlob = refined;
          }
          onProgress?.(100);
          return bestBlob;
        }

        if (scaledCanvas.width <= 48 || scaledCanvas.height <= 48) {
          break;
        }
      } finally {
        scaledCanvas.width = 0;
        scaledCanvas.height = 0;
      }
      scale *= 0.78;
    }

    onProgress?.(100);
    return bestBlob;
  } finally {
    baseCanvas.width = 0;
    baseCanvas.height = 0;
  }
}
