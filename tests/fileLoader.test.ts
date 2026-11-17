import { describe, it } from 'node:test';
import assert from 'node:assert';
import {
  validateBatchLimits,
  isHeicFile,
  isSupportedImageFile,
  MAX_FILES_LIMIT,
  MAX_TOTAL_BYTES,
  MAX_DIMENSION_LIMIT,
  MAX_PIXELS_LIMIT,
} from '../src/lib/fileLoader.ts';
import type { ImageItem } from '../src/types/index.ts';

function createMockFile(name: string, size: number, type = 'image/jpeg'): File {
  return {
    name,
    size,
    type,
  } as unknown as File;
}

function createMockItem(id: string, name: string, size: number): ImageItem {
  return {
    id,
    file: createMockFile(name, size),
    name,
    originalSize: size,
    originalWidth: 800,
    originalHeight: 600,
    originalFormat: 'image/jpeg',
    originalUrl: 'blob:test',
    thumbnailUrl: 'blob:test',
    exifOrientation: 1,
    status: 'idle',
    progress: 0,
  };
}

describe('fileLoader limits constants', () => {
  it('defines safe maximum limits', () => {
    assert.strictEqual(MAX_FILES_LIMIT, 200);
    assert.strictEqual(MAX_TOTAL_BYTES, 500 * 1024 * 1024);
    assert.strictEqual(MAX_DIMENSION_LIMIT, 16384);
    assert.strictEqual(MAX_PIXELS_LIMIT, 64 * 1024 * 1024);
  });
});

describe('validateBatchLimits', () => {
  it('accepts files within count and size limits', () => {
    const files = [
      createMockFile('a.jpg', 1024 * 1024),
      createMockFile('b.jpg', 2 * 1024 * 1024),
    ];
    const result = validateBatchLimits(files, []);
    assert.strictEqual(result.validFiles.length, 2);
    assert.strictEqual(result.rejectedReason, undefined);
  });

  it('rejects files when total limit of 200 is reached', () => {
    const existing = Array.from({ length: 200 }, (_, i) =>
      createMockItem(`item-${i}`, `photo-${i}.jpg`, 1000)
    );
    const newFiles = [createMockFile('overflow.jpg', 1000)];

    const result = validateBatchLimits(newFiles, existing);
    assert.strictEqual(result.validFiles.length, 0);
    assert.ok(result.rejectedReason?.includes('200'));
  });

  it('truncates excess files when batch crosses 200 files', () => {
    const existing = Array.from({ length: 198 }, (_, i) =>
      createMockItem(`item-${i}`, `photo-${i}.jpg`, 1000)
    );
    const newFiles = [
      createMockFile('allowed1.jpg', 1000),
      createMockFile('allowed2.jpg', 1000),
      createMockFile('rejected3.jpg', 1000),
    ];

    const result = validateBatchLimits(newFiles, existing);
    assert.strictEqual(result.validFiles.length, 2);
    assert.ok(result.rejectedReason?.includes('2 file yang ditambahkan'));
  });

  it('stops adding files when total size exceeds 500 MB', () => {
    const bigFile1 = createMockFile('big1.jpg', 300 * 1024 * 1024);
    const bigFile2 = createMockFile('big2.jpg', 250 * 1024 * 1024);

    const result = validateBatchLimits([bigFile1, bigFile2], []);
    assert.strictEqual(result.validFiles.length, 1);
    assert.ok(result.rejectedReason?.includes('500 MB'));
  });
});

describe('isHeicFile', () => {
  it('detects HEIC/HEIF files by extension', () => {
    assert.strictEqual(isHeicFile({ type: '' } as File, 'IMG_1234.HEIC'), true);
    assert.strictEqual(isHeicFile({ type: '' } as File, 'photo.heif'), true);
    assert.strictEqual(isHeicFile({ type: 'image/heic' } as File, 'photo.bin'), true);
  });

  it('returns false for standard image formats', () => {
    assert.strictEqual(isHeicFile({ type: 'image/jpeg' } as File, 'photo.jpg'), false);
    assert.strictEqual(isHeicFile({ type: 'image/png' } as File, 'graphic.png'), false);
    assert.strictEqual(isHeicFile({ type: 'image/webp' } as File, 'render.webp'), false);
  });
});

describe('isSupportedImageFile', () => {
  it('identifies supported image files correctly', () => {
    assert.strictEqual(isSupportedImageFile(createMockFile('a.jpg', 100, 'image/jpeg')), true);
    assert.strictEqual(isSupportedImageFile(createMockFile('b.png', 100, 'image/png')), true);
    assert.strictEqual(isSupportedImageFile(createMockFile('c.webp', 100, 'image/webp')), true);
    assert.strictEqual(isSupportedImageFile(createMockFile('d.heic', 100, 'image/heic')), true);
  });

  it('rejects unsupported files', () => {
    assert.strictEqual(isSupportedImageFile(createMockFile('doc.pdf', 100, 'application/pdf')), false);
    assert.strictEqual(isSupportedImageFile(createMockFile('script.js', 100, 'text/javascript')), false);
    assert.strictEqual(isSupportedImageFile(createMockFile('archive.zip', 100, 'application/zip')), false);
  });
});
