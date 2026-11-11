/**
 * Read EXIF orientation tag from an image Blob/File or ArrayBuffer.
 * Returns orientation number (1-8, default 1 if not found or not JPEG).
 */
export async function getExifOrientation(input: Blob | ArrayBuffer): Promise<number> {
  let buffer: ArrayBuffer;
  if (input instanceof Blob) {
    // Only read the first 128KB which contains EXIF metadata
    const slice = input.slice(0, 131072);
    buffer = await slice.arrayBuffer();
  } else {
    buffer = input;
  }

  const view = new DataView(buffer);
  if (view.byteLength < 4) return 1;

  // Check JPEG SOI marker (0xFFD8)
  if (view.getUint16(0, false) !== 0xffd8) {
    return 1;
  }

  let offset = 2;
  const length = view.byteLength;

  while (offset < length - 2) {
    const marker = view.getUint16(offset, false);
    offset += 2;

    // Check APP1 marker (0xFFE1) which contains EXIF
    if (marker === 0xffe1) {
      if (offset + 2 > length) break;
      const app1Length = view.getUint16(offset, false);
      offset += 2;

      // Check for 'Exif\0\0' (0x457869660000)
      if (
        view.getUint32(offset, false) === 0x45786966 &&
        view.getUint16(offset + 4, false) === 0x0000
      ) {
        const tiffOffset = offset + 6;
        if (tiffOffset + 8 > length) break;

        const isLittleEndian = view.getUint16(tiffOffset, false) === 0x4949;
        const firstIFDOffset = view.getUint32(tiffOffset + 4, isLittleEndian);

        if (tiffOffset + firstIFDOffset + 2 > length) break;
        const entries = view.getUint16(tiffOffset + firstIFDOffset, isLittleEndian);

        let entryOffset = tiffOffset + firstIFDOffset + 2;
        for (let i = 0; i < entries; i++) {
          if (entryOffset + 12 > length) break;
          const tag = view.getUint16(entryOffset, isLittleEndian);
          if (tag === 0x0112) {
            // Orientation tag
            const orientation = view.getUint16(entryOffset + 8, isLittleEndian);
            if (orientation >= 1 && orientation <= 8) {
              return orientation;
            }
          }
          entryOffset += 12;
        }
      }
      break;
    } else if ((marker & 0xff00) !== 0xff00) {
      break;
    } else {
      // Skip other markers
      if (offset + 2 > length) break;
      const markerLength = view.getUint16(offset, false);
      offset += markerLength;
    }
  }

  return 1;
}

/**
 * Calculate canvas dimensions based on orientation.
 * For orientations 5, 6, 7, 8, width and height are swapped.
 */
export function getOrientedDimensions(
  width: number,
  height: number,
  orientation: number
): { width: number; height: number } {
  if (orientation >= 5 && orientation <= 8) {
    return { width: height, height: width };
  }
  return { width, height };
}

/**
 * Transform 2D canvas context according to EXIF orientation.
 * Must be called before drawImage(img, 0, 0, width, height).
 */
export function applyOrientationTransform(
  ctx: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D,
  orientation: number,
  width: number,
  height: number
): void {
  switch (orientation) {
    case 2:
      // Flip horizontal
      ctx.translate(width, 0);
      ctx.scale(-1, 1);
      break;
    case 3:
      // Rotate 180
      ctx.translate(width, height);
      ctx.rotate(Math.PI);
      break;
    case 4:
      // Flip vertical
      ctx.translate(0, height);
      ctx.scale(1, -1);
      break;
    case 5:
      // Transpose
      ctx.rotate(0.5 * Math.PI);
      ctx.scale(1, -1);
      break;
    case 6:
      // Rotate 90 CW
      ctx.rotate(0.5 * Math.PI);
      ctx.translate(0, -height);
      break;
    case 7:
      // Transverse
      ctx.rotate(0.5 * Math.PI);
      ctx.translate(width, -height);
      ctx.scale(-1, 1);
      break;
    case 8:
      // Rotate 270 CW (90 CCW)
      ctx.rotate(-0.5 * Math.PI);
      ctx.translate(-width, 0);
      break;
    default:
      // 1 or normal
      break;
  }
}

/**
 * Extract EXIF APP1 segment from JPEG buffer to restore if requested.
 */
export function extractExifSegment(buffer: ArrayBuffer): Uint8Array | null {
  const view = new DataView(buffer);
  if (view.byteLength < 4 || view.getUint16(0, false) !== 0xffd8) {
    return null;
  }

  let offset = 2;
  const length = view.byteLength;

  while (offset < length - 2) {
    const marker = view.getUint16(offset, false);
    offset += 2;

    if (marker === 0xffe1) {
      if (offset + 2 > length) break;
      const app1Length = view.getUint16(offset, false);
      // Return the entire marker + length + payload
      return new Uint8Array(buffer, offset - 2, app1Length + 2);
    } else if ((marker & 0xff00) !== 0xff00 || marker === 0xffda) {
      // SOS marker or invalid marker
      break;
    } else {
      if (offset + 2 > length) break;
      const markerLength = view.getUint16(offset, false);
      offset += markerLength;
    }
  }

  return null;
}

/**
 * Insert EXIF APP1 segment into newly compressed JPEG blob.
 */
export async function injectExifToJpeg(jpegBlob: Blob, exifSegment: Uint8Array): Promise<Blob> {
  const buffer = await jpegBlob.arrayBuffer();
  const view = new DataView(buffer);

  if (view.byteLength < 2 || view.getUint16(0, false) !== 0xffd8) {
    return jpegBlob; // Not JPEG, return as-is
  }

  // Prepend EXIF APP1 right after SOI (0xFFD8)
  const part1 = new Uint8Array(buffer, 0, 2);
  const part2 = new Uint8Array(buffer, 2);

  return new Blob(
    [part1 as unknown as BlobPart, exifSegment as unknown as BlobPart, part2 as unknown as BlobPart],
    { type: 'image/jpeg' }
  );
}
