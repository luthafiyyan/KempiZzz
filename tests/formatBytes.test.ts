import { describe, it } from 'node:test';
import assert from 'node:assert';
import {
  formatBytes,
  calculateSavedPercentage,
  sanitizeFileName,
  generateOutputFileName,
} from '../src/lib/formatBytes.ts';

describe('formatBytes utility', () => {
  it('formats zero bytes correctly', () => {
    assert.strictEqual(formatBytes(0), '0 B');
  });

  it('formats bytes, kilobytes, and megabytes', () => {
    assert.strictEqual(formatBytes(500), '500 B');
    assert.strictEqual(formatBytes(1024), '1 KB');
    assert.strictEqual(formatBytes(1536), '1.5 KB');
    assert.strictEqual(formatBytes(1024 * 1024), '1 MB');
    assert.strictEqual(formatBytes(2.5 * 1024 * 1024), '2.5 MB');
  });

  it('respects decimal places argument', () => {
    assert.strictEqual(formatBytes(1536, 0), '2 KB');
    assert.strictEqual(formatBytes(1536, 2), '1.5 KB');
  });
});

describe('calculateSavedPercentage utility', () => {
  it('calculates savings percentage accurately', () => {
    assert.strictEqual(calculateSavedPercentage(1000, 500), 50);
    assert.strictEqual(calculateSavedPercentage(1000, 250), 75);
    assert.strictEqual(calculateSavedPercentage(1000, 1000), 0);
  });

  it('returns 0 when original bytes is 0 or negative', () => {
    assert.strictEqual(calculateSavedPercentage(0, 100), 0);
    assert.strictEqual(calculateSavedPercentage(-10, 100), 0);
  });

  it('clamps to 0 when result is larger than original', () => {
    assert.strictEqual(calculateSavedPercentage(500, 1000), 0);
  });
});

describe('sanitizeFileName utility (Zip Slip / Path Traversal mitigation)', () => {
  it('strips directory traversal patterns (../ and ..\\)', () => {
    assert.strictEqual(sanitizeFileName('../../etc/passwd'), 'etc_passwd');
    assert.strictEqual(sanitizeFileName('..\\..\\windows\\system32'), 'windows_system32');
    assert.strictEqual(sanitizeFileName('../../../payload.png'), 'payload.png');
  });

  it('replaces dangerous and illegal OS characters with underscore', () => {
    assert.strictEqual(sanitizeFileName('my<bad>:file"name|test?.jpg'), 'my_bad__file_name_test_.jpg');
    assert.strictEqual(sanitizeFileName('test/path/to/file.jpg'), 'test_path_to_file.jpg');
  });

  it('removes null bytes', () => {
    assert.strictEqual(sanitizeFileName('image\0.jpg'), 'image.jpg');
  });

  it('returns safe fallback for empty or whitespace strings', () => {
    assert.strictEqual(sanitizeFileName(''), 'file');
    assert.strictEqual(sanitizeFileName('   '), 'file');
    assert.strictEqual(sanitizeFileName('../..'), 'file');
  });
});

describe('generateOutputFileName utility', () => {
  it('replaces {name} placeholder with original base name', () => {
    assert.strictEqual(
      generateOutputFileName('photo.jpeg', '{name}_kempiZzz', 'jpg'),
      'photo_kempiZzz.jpg'
    );
  });

  it('handles custom prefix pattern', () => {
    assert.strictEqual(
      generateOutputFileName('document.png', 'compressed_{name}', 'webp'),
      'compressed_document.webp'
    );
  });

  it('sanitizes malicious pattern trying path traversal', () => {
    const maliciousPattern = '../../secret/{name}';
    const output = generateOutputFileName('avatar.jpg', maliciousPattern, 'jpg');
    assert.ok(!output.includes('..'), 'Output must not contain relative path traversal');
    assert.ok(!output.includes('/'), 'Output must not contain slashes');
  });

  it('strips leading dot from outputExtension', () => {
    assert.strictEqual(
      generateOutputFileName('pic.png', '{name}', '.webp'),
      'pic.webp'
    );
  });
});
