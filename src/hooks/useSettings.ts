import { useCallback, useEffect, useState } from 'react';
import type { CompressionSettings, MaxWidthOption, OutputFormat } from '../types';

const STORAGE_KEY = 'kempizzzin-settings-v1';

export const DEFAULT_SETTINGS: CompressionSettings = {
  quality: 75,
  maxWidth: 1920,
  format: 'same',
  targetSizeKB: null,
};

const VALID_MAX_WIDTHS: MaxWidthOption[] = ['original', 3840, 1920, 1280, 800];
const VALID_FORMATS: OutputFormat[] = ['same', 'image/jpeg', 'image/webp'];

function loadSettings(): CompressionSettings {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<CompressionSettings>;

    const quality =
      typeof parsed.quality === 'number' && parsed.quality >= 10 && parsed.quality <= 100
        ? Math.round(parsed.quality)
        : DEFAULT_SETTINGS.quality;

    const maxWidth = VALID_MAX_WIDTHS.includes(parsed.maxWidth as MaxWidthOption)
      ? (parsed.maxWidth as MaxWidthOption)
      : DEFAULT_SETTINGS.maxWidth;

    const format = VALID_FORMATS.includes(parsed.format as OutputFormat)
      ? (parsed.format as OutputFormat)
      : DEFAULT_SETTINGS.format;

    const targetSizeKB =
      typeof parsed.targetSizeKB === 'number' && parsed.targetSizeKB > 0
        ? Math.round(parsed.targetSizeKB)
        : null;

    return { quality, maxWidth, format, targetSizeKB };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function useSettings() {
  const [settings, setSettings] = useState<CompressionSettings>(loadSettings);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, [settings]);

  const updateSettings = useCallback((patch: Partial<CompressionSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  const resetSettings = useCallback(() => {
    setSettings(DEFAULT_SETTINGS);
  }, []);

  return { settings, updateSettings, resetSettings };
}
