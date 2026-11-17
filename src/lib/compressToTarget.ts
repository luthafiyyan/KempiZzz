import { CompressionSettings, ImageItem, OutputFormat } from '../types';
import { applyOrientationTransform, extractExifSegment, getOrientedDimensions, injectExifToJpeg } from './exifOrientation';
import { calculateSavedPercentage, generateOutputFileName } from './formatBytes';

export interface CompressionExecutionResult {
  status: 'completed' | 'optimal' | 'target_not_reached' | 'error';
  blob: Blob;
  size: number;
  width: number;
  height: number;
  format: string;
  outputFileName: string;
  savedPercentage: number;
  statusMessage: string;
  error?: string;
}

export type CompressionInput = Pick<
  ImageItem,
  'name' | 'originalSize' | 'originalFormat' | 'exifOrientation'
> & { file: Blob };

/**
 * Determine export MIME type and extension from settings and original format.
 */
export function resolveOutputFormat(
  outputSetting: OutputFormat,
  originalFormat: string,
  originalFileName: string
): { mimeType: string; extension: string } {
  if (outputSetting === 'image/jpeg') {
    return { mimeType: 'image/jpeg', extension: 'jpg' };
  }
  if (outputSetting === 'image/webp') {
    return { mimeType: 'image/webp', extension: 'webp' };
  }

  // 'original' mode:
  const lowerName = originalFileName.toLowerCase();
  if (originalFormat === 'image/png' || lowerName.endsWith('.png')) {
    return { mimeType: 'image/png', extension: 'png' };
  }
  if (originalFormat === 'image/webp' || lowerName.endsWith('.webp')) {
    return { mimeType: 'image/webp', extension: 'webp' };
  }
  // Default to JPEG for JPG/JPEG/HEIC/HEIF or other formats
  return { mimeType: 'image/jpeg', extension: 'jpg' };
}

/**
 * Helper to export canvas to Blob across OffscreenCanvas or HTMLCanvasElement.
 */
async function canvasToBlob(
  canvas: HTMLCanvasElement | OffscreenCanvas,
  mimeType: string,
  quality: number
): Promise<Blob> {
  let blob: Blob;
  if ('convertToBlob' in canvas && typeof (canvas as OffscreenCanvas).convertToBlob === 'function') {
    blob = await (canvas as OffscreenCanvas).convertToBlob({
      type: mimeType,
      quality: mimeType === 'image/png' ? undefined : quality,
    });
  } else {
    const htmlCanvas = canvas as HTMLCanvasElement;
    blob = await new Promise<Blob>((resolve, reject) => {
      htmlCanvas.toBlob(
        (result) => {
          if (result) {
            resolve(result);
          } else {
            reject(new Error('Gagal mengekspor kanvas menjadi gambar.'));
          }
        },
        mimeType,
        mimeType === 'image/png' ? undefined : quality
      );
    });
  }

  if (blob.type !== mimeType) {
    throw new Error(`Browser tidak mendukung format output ${mimeType}.`);
  }
  return blob;
}

/**
 * Render image source onto a canvas with target width, height, orientation, and optional background fill.
 * When converting transparent PNG/WebP to JPEG, filling with white prevents an uninitialized black background.
 */
function renderToCanvas(
  imageSource: CanvasImageSource,
  targetWidth: number,
  targetHeight: number,
  orientation: number,
  fillBackground?: string
): HTMLCanvasElement | OffscreenCanvas {
  let canvas: HTMLCanvasElement | OffscreenCanvas;
  if (typeof OffscreenCanvas !== 'undefined') {
    canvas = new OffscreenCanvas(targetWidth, targetHeight);
  } else {
    canvas = document.createElement('canvas');
    canvas.width = targetWidth;
    canvas.height = targetHeight;
  }

  const ctx = canvas.getContext('2d', { alpha: !fillBackground }) as
    | CanvasRenderingContext2D
    | OffscreenCanvasRenderingContext2D;

  if (!ctx) {
    throw new Error('Gagal menginisialisasi konteks 2D canvas.');
  }

  // If exporting to a format that doesn't support alpha (e.g. JPEG), fill background with solid white
  if (fillBackground) {
    ctx.fillStyle = fillBackground;
    ctx.fillRect(0, 0, targetWidth, targetHeight);
  }

  // Use high-quality image smoothing
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  ctx.save();
  // Apply orientation transform
  applyOrientationTransform(ctx, orientation, targetWidth, targetHeight);

  // If orientation swaps w/h, image coordinates are based on oriented bounding
  if (orientation >= 5 && orientation <= 8) {
    ctx.drawImage(imageSource, 0, 0, targetHeight, targetWidth);
  } else {
    ctx.drawImage(imageSource, 0, 0, targetWidth, targetHeight);
  }
  ctx.restore();

  return canvas;
}

/**
 * Load image file or blob into an ImageBitmap or HTMLImageElement.
 */
export async function loadImageSource(
  fileOrBlob: Blob
): Promise<{ source: CanvasImageSource; width: number; height: number; cleanup: () => void }> {
  // If createImageBitmap is available and supports basic bitmap
  if (typeof createImageBitmap !== 'undefined') {
    try {
      const bitmap = await createImageBitmap(fileOrBlob);
      return {
        source: bitmap,
        width: bitmap.width,
        height: bitmap.height,
        cleanup: () => {
          bitmap.close();
        },
      };
    } catch {
      // Fallback to HTMLImageElement below
    }
  }

  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(fileOrBlob);
    img.onload = () => {
      const resolved = {
        source: img,
        width: img.naturalWidth,
        height: img.naturalHeight,
        cleanup: () => {
          URL.revokeObjectURL(url);
        },
      };
      resolve(resolved);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Gagal memuat gambar untuk diproses.'));
    };
    img.src = url;
  });
}

/**
 * Main compression engine implementing the user's detailed algorithm:
 * - Target size or manual quality
 * - Binary search quality (0.40 to 0.92, max 7 iterations)
 * - Dimension reduction (10% step) if min quality still exceeds target
 * - EXIF handling
 * - PNG lossless alert
 */
export async function compressImageItem(
  item: CompressionInput,
  settings: CompressionSettings,
  onProgress?: (progress: number, message: string) => void
): Promise<CompressionExecutionResult> {
  const { mimeType, extension } = resolveOutputFormat(
    settings.outputFormat,
    item.originalFormat,
    item.name
  );
  const outputFileName = generateOutputFileName(item.name, settings.filenamePattern, extension);

  let exifSegment: Uint8Array | null = null;
  if (settings.preserveExif && (item.originalFormat === 'image/jpeg' || item.originalFormat === 'image/jpg')) {
    const buf = await item.file.arrayBuffer();
    exifSegment = extractExifSegment(buf);
  }

  onProgress?.(15, 'Membaca gambar...');
  const loaded = await loadImageSource(item.file);

  try {
    // 1. Calculate oriented dimensions
    const oriented = getOrientedDimensions(loaded.width, loaded.height, item.exifOrientation);
    let baseWidth = oriented.width;
    let baseHeight = oriented.height;

    // 2. Apply optional max width resize
    if (settings.enableResize && settings.maxWidth > 0 && baseWidth > settings.maxWidth) {
      const scale = settings.maxWidth / baseWidth;
      baseWidth = Math.round(baseWidth * scale);
      baseHeight = Math.round(baseHeight * scale);
    }

    const isJpeg = mimeType === 'image/jpeg' || mimeType === 'image/jpg';
    const bgFill = isJpeg ? '#ffffff' : undefined;

    // Manual quality mode
    if (settings.mode === 'manual') {
      onProgress?.(50, `Mengompres kualitas ${(settings.manualQuality * 100).toFixed(0)}%...`);
      const canvas = renderToCanvas(loaded.source, baseWidth, baseHeight, item.exifOrientation, bgFill);
      let resultBlob = await canvasToBlob(canvas, mimeType, settings.manualQuality);

      if (settings.preserveExif && exifSegment && mimeType === 'image/jpeg') {
        resultBlob = await injectExifToJpeg(resultBlob, exifSegment);
      }

      onProgress?.(90, 'Memeriksa hasil...');

      const saved = calculateSavedPercentage(item.originalSize, resultBlob.size);
      return {
        status: saved > 0 ? 'completed' : 'optimal',
        blob: resultBlob,
        size: resultBlob.size,
        width: baseWidth,
        height: baseHeight,
        format: mimeType,
        outputFileName,
        savedPercentage: saved,
        statusMessage: saved > 0
          ? `Selesai (hemat ${saved}%)`
          : 'Pengaturan diterapkan; ukuran hasil tidak lebih kecil dari file asli',
      };
    }

    // TARGET SIZE MODE
    const targetBytes =
      settings.targetSizeValue * (settings.targetSizeUnit === 'MB' ? 1024 * 1024 : 1024);
    const targetImageBytes = Math.max(0, targetBytes - (exifSegment?.byteLength ?? 0));

    onProgress?.(30, 'Memulai optimasi ukuran target...');

    let currentWidth = baseWidth;
    let currentHeight = baseHeight;
    let bestBlob: Blob | null = null;
    let bestBlobSize = Infinity;
    let bestWidth = currentWidth;
    let bestHeight = currentHeight;
    let reachedTarget = false;

    const maxDimensionPasses = 64;

    for (let pass = 0; pass < maxDimensionPasses; pass++) {
      if (pass > 0) {
        const nextWidth = Math.max(1, Math.round(currentWidth * 0.9));
        const nextHeight = Math.max(1, Math.round(currentHeight * 0.9));
        if (nextWidth === currentWidth && nextHeight === currentHeight) break;
        currentWidth = nextWidth;
        currentHeight = nextHeight;
      }

      const canvas = renderToCanvas(loaded.source, currentWidth, currentHeight, item.exifOrientation, bgFill);

      // If output is PNG, quality is ignored by browser canvas toBlob
      if (mimeType === 'image/png') {
        const pngBlob = await canvasToBlob(canvas, mimeType, 1.0);
        if (pngBlob.size <= targetImageBytes) {
          bestBlob = pngBlob;
          bestBlobSize = pngBlob.size;
          bestWidth = currentWidth;
          bestHeight = currentHeight;
          reachedTarget = true;
          break;
        } else {
          if (!bestBlob || pngBlob.size < bestBlobSize) {
            bestBlob = pngBlob;
            bestBlobSize = pngBlob.size;
            bestWidth = currentWidth;
            bestHeight = currentHeight;
          }
          // Continue downscale pass
          continue;
        }
      }

      // Initial test with quality 0.92
      let initialBlob = await canvasToBlob(canvas, mimeType, 0.92);
      if (initialBlob.size <= targetImageBytes) {
        bestBlob = initialBlob;
        bestBlobSize = initialBlob.size;
        bestWidth = currentWidth;
        bestHeight = currentHeight;
        reachedTarget = true;
        break;
      }

      // Test lower bound (0.40)
      const minQuality = 0.4;
      const minQualityBlob = await canvasToBlob(canvas, mimeType, minQuality);
      if (minQualityBlob.size > targetImageBytes) {
        // Even at 0.4, it exceeds target. Save this as candidate if better, then downscale dimensions
        if (!bestBlob || minQualityBlob.size < bestBlobSize) {
          bestBlob = minQualityBlob;
          bestBlobSize = minQualityBlob.size;
          bestWidth = currentWidth;
          bestHeight = currentHeight;
        }
        // Proceed to next dimension pass
        continue;
      }

      // Binary search quality between 0.40 and 0.92
      // minQualityBlob is <= targetBytes, and initialBlob is > targetBytes
      let low = 0.4;
      let high = 0.92;
      let iterations = 0;
      let currentBestCandidate: Blob = minQualityBlob;

      while (iterations < 7 && high - low > 0.02) {
        iterations++;
        const mid = (low + high) / 2;
        onProgress?.(
          Math.min(85, 30 + pass * 12 + iterations * 4),
          `Menyesuaikan kualitas (${(mid * 100).toFixed(0)}%)...`
        );

        const testBlob = await canvasToBlob(canvas, mimeType, mid);
        if (testBlob.size <= targetImageBytes) {
          currentBestCandidate = testBlob;
          low = mid; // Try for better visual fidelity
        } else {
          high = mid; // Needs more compression
        }
      }

      bestBlob = currentBestCandidate;
      bestBlobSize = currentBestCandidate.size;
      bestWidth = currentWidth;
      bestHeight = currentHeight;
      reachedTarget = true;
      break;
    }

    if (!bestBlob) {
      // Fallback
      const fallbackCanvas = renderToCanvas(loaded.source, baseWidth, baseHeight, item.exifOrientation, bgFill);
      bestBlob = await canvasToBlob(fallbackCanvas, mimeType, 0.7);
      bestBlobSize = bestBlob.size;
    }

    if (settings.preserveExif && exifSegment && mimeType === 'image/jpeg') {
      bestBlob = await injectExifToJpeg(bestBlob, exifSegment);
      bestBlobSize = bestBlob.size;
    }

    const saved = calculateSavedPercentage(item.originalSize, bestBlob.size);

    if (!reachedTarget || bestBlob.size > targetBytes) {
      return {
        status: 'target_not_reached',
        blob: bestBlob,
        size: bestBlob.size,
        width: bestWidth,
        height: bestHeight,
        format: mimeType,
        outputFileName,
        savedPercentage: saved,
        statusMessage: `Tidak mencapai target (terkecil: ${Math.round(bestBlob.size / 1024)} KB)`,
      };
    }

    return {
      status: saved > 0 ? 'completed' : 'optimal',
      blob: bestBlob,
      size: bestBlob.size,
      width: bestWidth,
      height: bestHeight,
      format: mimeType,
      outputFileName,
      savedPercentage: saved,
      statusMessage: saved > 0
        ? `Selesai (hemat ${saved}%)`
        : 'Target ukuran tercapai; pengaturan output diterapkan',
    };
  } finally {
    loaded.cleanup();
  }
}
