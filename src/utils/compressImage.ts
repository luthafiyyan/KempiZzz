import imageCompression from 'browser-image-compression';
import type { Dimensions } from '../types';

export interface CompressImageOptions {
  targetMime: string;
  quality: number;
  maxWidthOrHeight?: number;
  targetBytes?: number;
  signal?: AbortSignal;
  onProgress?: (progress: number) => void;
}

export interface CompressImageResult {
  blob: Blob;
  mimeType: string;
  originalDimensions: Dimensions;
  compressedDimensions: Dimensions;
  didResize: boolean;
  alreadyMeetsAll: boolean;
}

function checkAborted(signal?: AbortSignal) {
  if (signal?.aborted) {
    throw new DOMException('Aborted', 'AbortError');
  }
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

function drawWithCanvasBackground(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  targetMime: string
) {
  if (targetMime === 'image/jpeg') {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, width, height);
  }
}

function drawOrientedFallback(
  img: HTMLImageElement,
  orientation: number,
  autoOriented: boolean
): HTMLCanvasElement {
  const w = img.naturalWidth;
  const h = img.naturalHeight;
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Konteks kanvas tidak tersedia');
  }

  if (autoOriented || orientation <= 1 || orientation > 8) {
    canvas.width = w;
    canvas.height = h;
    ctx.drawImage(img, 0, 0);
    return canvas;
  }

  const swap = orientation > 4 && orientation < 9;
  canvas.width = swap ? h : w;
  canvas.height = swap ? w : h;

  switch (orientation) {
    case 2:
      ctx.transform(-1, 0, 0, 1, w, 0);
      break;
    case 3:
      ctx.transform(-1, 0, 0, -1, w, h);
      break;
    case 4:
      ctx.transform(1, 0, 0, -1, 0, h);
      break;
    case 5:
      ctx.transform(0, 1, 1, 0, 0, 0);
      break;
    case 6:
      ctx.transform(0, 1, -1, 0, h, 0);
      break;
    case 7:
      ctx.transform(0, -1, -1, 0, h, w);
      break;
    case 8:
      ctx.transform(0, -1, 1, 0, 0, w);
      break;
  }

  ctx.drawImage(img, 0, 0, w, h);
  return canvas;
}

async function decodeToOrientedCanvas(file: File): Promise<{
  canvas: HTMLCanvasElement;
  originalDimensions: Dimensions;
}> {
  if (typeof createImageBitmap === 'function') {
    try {
      let bitmap: ImageBitmap;
      try {
        bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
      } catch {
        bitmap = await createImageBitmap(file);
      }
      const canvas = document.createElement('canvas');
      canvas.width = bitmap.width;
      canvas.height = bitmap.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        bitmap.close();
        throw new Error('Konteks kanvas tidak tersedia');
      }
      ctx.drawImage(bitmap, 0, 0);
      const originalDimensions = { width: bitmap.width, height: bitmap.height };
      bitmap.close();
      return { canvas, originalDimensions };
    } catch {
      // Fallback to HTMLImageElement
    }
  }

  const orientation = await imageCompression.getExifOrientation(file).catch(() => 1);
  const autoOriented =
    typeof CSS !== 'undefined' && typeof CSS.supports === 'function'
      ? CSS.supports('image-orientation', 'from-image')
      : true;

  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        const canvas = drawOrientedFallback(img, orientation, autoOriented);
        URL.revokeObjectURL(url);
        resolve({
          canvas,
          originalDimensions: { width: canvas.width, height: canvas.height },
        });
      } catch (err) {
        URL.revokeObjectURL(url);
        reject(err instanceof Error ? err : new Error('Gagal memproses gambar'));
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Gagal membaca gambar'));
    };
    img.src = url;
  });
}

function createScaledCanvas(
  source: HTMLCanvasElement,
  targetWidth: number,
  targetHeight: number,
  targetMime: string
): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = targetWidth;
  canvas.height = targetHeight;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Konteks kanvas tidak tersedia');
  }
  drawWithCanvasBackground(ctx, targetWidth, targetHeight, targetMime);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(source, 0, 0, targetWidth, targetHeight);
  return canvas;
}

export async function compressImage(
  file: File,
  options: CompressImageOptions
): Promise<CompressImageResult> {
  const { targetMime, quality, maxWidthOrHeight, targetBytes, signal, onProgress } = options;

  checkAborted(signal);
  onProgress?.(10);

  const { canvas: decodedCanvas, originalDimensions } = await decodeToOrientedCanvas(file);
  checkAborted(signal);
  onProgress?.(25);

  const maxSide = Math.max(originalDimensions.width, originalDimensions.height);
  const needsMaxSideResize =
    typeof maxWidthOrHeight === 'number' &&
    Number.isFinite(maxWidthOrHeight) &&
    maxWidthOrHeight > 0 &&
    maxSide > maxWidthOrHeight;

  const baseWidth = needsMaxSideResize
    ? Math.max(1, Math.round((originalDimensions.width * maxWidthOrHeight!) / maxSide))
    : originalDimensions.width;
  const baseHeight = needsMaxSideResize
    ? Math.max(1, Math.round((originalDimensions.height * maxWidthOrHeight!) / maxSide))
    : originalDimensions.height;

  const alreadyFitsTarget =
    typeof targetBytes === 'number' && targetBytes > 0 ? file.size <= targetBytes : false;

  if (
    alreadyFitsTarget &&
    !needsMaxSideResize &&
    targetMime === file.type
  ) {
    decodedCanvas.width = 0;
    decodedCanvas.height = 0;
    onProgress?.(100);
    return {
      blob: file,
      mimeType: file.type,
      originalDimensions,
      compressedDimensions: originalDimensions,
      didResize: false,
      alreadyMeetsAll: true,
    };
  }

  let baseCanvas: HTMLCanvasElement;
  if (needsMaxSideResize || targetMime === 'image/jpeg') {
    baseCanvas = createScaledCanvas(decodedCanvas, baseWidth, baseHeight, targetMime);
    decodedCanvas.width = 0;
    decodedCanvas.height = 0;
  } else {
    baseCanvas = decodedCanvas;
  }

  try {
    checkAborted(signal);
    const normalizedQuality = Math.min(1, Math.max(0.1, quality / 100));

    if (typeof targetBytes !== 'number' || targetBytes <= 0) {
      onProgress?.(60);
      const blob = await canvasToBlob(baseCanvas, targetMime, normalizedQuality);
      checkAborted(signal);
      onProgress?.(100);
      return {
        blob,
        mimeType: blob.type || targetMime,
        originalDimensions,
        compressedDimensions: { width: baseCanvas.width, height: baseCanvas.height },
        didResize: needsMaxSideResize,
        alreadyMeetsAll: false,
      };
    }

    onProgress?.(35);
    let isLossy = targetMime === 'image/jpeg' || targetMime === 'image/webp';
    let bestBlob: Blob;
    let bestDims: Dimensions = { width: baseCanvas.width, height: baseCanvas.height };

    if (isLossy) {
      const highBlob = await canvasToBlob(baseCanvas, targetMime, 0.95);
      checkAborted(signal);

      if (highBlob.type && highBlob.type !== targetMime && highBlob.type === 'image/png') {
        isLossy = false;
      }

      if (highBlob.size <= targetBytes) {
        onProgress?.(100);
        return {
          blob: highBlob,
          mimeType: highBlob.type || targetMime,
          originalDimensions,
          compressedDimensions: bestDims,
          didResize: needsMaxSideResize,
          alreadyMeetsAll: false,
        };
      }

      bestBlob = highBlob;
    } else {
      const pngBlob = await canvasToBlob(baseCanvas, targetMime, 0.92);
      checkAborted(signal);
      if (pngBlob.size <= targetBytes) {
        onProgress?.(100);
        return {
          blob: pngBlob,
          mimeType: pngBlob.type || targetMime,
          originalDimensions,
          compressedDimensions: bestDims,
          didResize: needsMaxSideResize,
          alreadyMeetsAll: false,
        };
      }
      bestBlob = pngBlob;
    }

    if (isLossy) {
      const minQ = 0.08;
      const lowestAtBaseRes = await canvasToBlob(baseCanvas, targetMime, minQ);
      checkAborted(signal);

      if (lowestAtBaseRes.size < bestBlob.size) {
        bestBlob = lowestAtBaseRes;
      }

      if (lowestAtBaseRes.size <= targetBytes) {
        let lo = minQ;
        let hi = 0.95;
        bestBlob = lowestAtBaseRes;

        for (let i = 0; i < 8; i += 1) {
          checkAborted(signal);
          const mid = (lo + hi) / 2;
          const candidate = await canvasToBlob(baseCanvas, targetMime, mid);
          onProgress?.(40 + Math.round(((i + 1) / 8) * 55));
          if (candidate.size <= targetBytes) {
            bestBlob = candidate;
            lo = mid;
          } else {
            hi = mid;
          }
        }

        onProgress?.(100);
        return {
          blob: bestBlob,
          mimeType: bestBlob.type || targetMime,
          originalDimensions,
          compressedDimensions: bestDims,
          didResize: needsMaxSideResize,
          alreadyMeetsAll: false,
        };
      }
    }

    let scale = 0.85;
    for (let step = 0; step < 20; step += 1) {
      checkAborted(signal);
      const nextW = Math.max(24, Math.round(baseCanvas.width * scale));
      const nextH = Math.max(24, Math.round(baseCanvas.height * scale));
      const scaledCanvas = createScaledCanvas(baseCanvas, nextW, nextH, targetMime);

      try {
        const testQuality = isLossy ? 0.65 : 0.92;
        let candidate = await canvasToBlob(scaledCanvas, targetMime, testQuality);
        let lo = testQuality;
        let hi = 0.92;

        if (candidate.size > targetBytes && isLossy) {
          lo = 0.1;
          hi = testQuality;
          candidate = await canvasToBlob(scaledCanvas, targetMime, lo);
        }

        if (candidate.size < bestBlob.size) {
          bestBlob = candidate;
          bestDims = { width: nextW, height: nextH };
        }

        onProgress?.(Math.min(95, 50 + Math.round(((step + 1) / 20) * 45)));

        if (candidate.size <= targetBytes) {
          bestBlob = candidate;
          bestDims = { width: nextW, height: nextH };

          if (isLossy) {
            for (let i = 0; i < 6; i += 1) {
              checkAborted(signal);
              const mid = (lo + hi) / 2;
              const tryBlob = await canvasToBlob(scaledCanvas, targetMime, mid);
              if (tryBlob.size <= targetBytes) {
                bestBlob = tryBlob;
                lo = mid;
              } else {
                hi = mid;
              }
            }
          }

          onProgress?.(100);
          return {
            blob: bestBlob,
            mimeType: bestBlob.type || targetMime,
            originalDimensions,
            compressedDimensions: bestDims,
            didResize: true,
            alreadyMeetsAll: false,
          };
        }

        if (nextW <= 32 && nextH <= 32) {
          break;
        }
      } finally {
        scaledCanvas.width = 0;
        scaledCanvas.height = 0;
      }

      scale *= 0.8;
    }

    onProgress?.(100);
    return {
      blob: bestBlob,
      mimeType: bestBlob.type || targetMime,
      originalDimensions,
      compressedDimensions: bestDims,
      didResize:
        bestDims.width !== originalDimensions.width ||
        bestDims.height !== originalDimensions.height,
      alreadyMeetsAll: false,
    };
  } finally {
    baseCanvas.width = 0;
    baseCanvas.height = 0;
  }
}
