import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useReducer,
  useRef,
} from 'react';
import imageCompression from 'browser-image-compression';
import type { CompressionSettings, Dimensions, PhotoItem } from '../types';
import { compressToTargetSize } from '../utils/compressToTarget';
import { validateFiles } from '../utils/fileChecks';
import { useObjectUrls } from './useObjectUrls';
import { useSettings } from './useSettings';

const MAX_CONCURRENCY = 3;

interface CompressorState {
  items: PhotoItem[];
  rejectionErrors: string[];
  selectedCompareId: string | null;
  queueTick: number;
}

type Action =
  | { type: 'ADD_ITEMS'; items: PhotoItem[] }
  | { type: 'SET_REJECTION_ERRORS'; errors: string[] }
  | { type: 'CLEAR_REJECTION_ERRORS' }
  | { type: 'SET_ORIGINAL_DIMENSIONS'; id: string; dimensions: Dimensions }
  | { type: 'START_PROCESSING'; id: string }
  | { type: 'SET_PROGRESS'; id: string; progress: number }
  | {
      type: 'COMPLETE_ITEM';
      id: string;
      status: 'done' | 'optimal';
      compressedBlob: Blob;
      compressedSize: number;
      compressedUrl: string;
      compressedDimensions: Dimensions | null;
      compressedMimeType: string;
    }
  | { type: 'FAIL_ITEM'; id: string; error: string }
  | { type: 'RETRY_ITEM'; id: string }
  | { type: 'REMOVE_ITEM'; id: string }
  | { type: 'REQUEUE_ALL' }
  | { type: 'CLEAR_ALL' }
  | { type: 'SELECT_COMPARE'; id: string }
  | { type: 'QUEUE_TICK' };

const initialState: CompressorState = {
  items: [],
  rejectionErrors: [],
  selectedCompareId: null,
  queueTick: 0,
};

function reducer(state: CompressorState, action: Action): CompressorState {
  switch (action.type) {
    case 'ADD_ITEMS':
      return {
        ...state,
        items: [...state.items, ...action.items],
      };

    case 'SET_REJECTION_ERRORS':
      return {
        ...state,
        rejectionErrors: action.errors,
      };

    case 'CLEAR_REJECTION_ERRORS':
      return {
        ...state,
        rejectionErrors: [],
      };

    case 'SET_ORIGINAL_DIMENSIONS':
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.id ? { ...item, originalDimensions: action.dimensions } : item
        ),
      };

    case 'START_PROCESSING':
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.id
            ? { ...item, status: 'processing', progress: 0, error: undefined }
            : item
        ),
      };

    case 'SET_PROGRESS':
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.id && item.status === 'processing'
            ? { ...item, progress: Math.min(100, Math.max(0, Math.round(action.progress))) }
            : item
        ),
      };

    case 'COMPLETE_ITEM': {
      const nextItems = state.items.map((item) =>
        item.id === action.id
          ? {
              ...item,
              status: action.status,
              progress: 100,
              compressedBlob: action.compressedBlob,
              compressedSize: action.compressedSize,
              compressedUrl: action.compressedUrl,
              compressedDimensions: action.compressedDimensions,
              compressedMimeType: action.compressedMimeType,
              error: undefined,
            }
          : item
      );
      const hasValidSelection = nextItems.some(
        (i) => i.id === state.selectedCompareId && (i.status === 'done' || i.status === 'optimal')
      );
      return {
        ...state,
        items: nextItems,
        selectedCompareId: hasValidSelection ? state.selectedCompareId : action.id,
      };
    }

    case 'FAIL_ITEM':
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.id
            ? { ...item, status: 'failed', progress: 0, error: action.error }
            : item
        ),
      };

    case 'RETRY_ITEM':
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.id
            ? {
                ...item,
                status: 'queued',
                progress: 0,
                compressedBlob: null,
                compressedSize: null,
                compressedUrl: null,
                compressedDimensions: null,
                compressedMimeType: null,
                error: undefined,
              }
            : item
        ),
        queueTick: state.queueTick + 1,
      };

    case 'REMOVE_ITEM': {
      const nextItems = state.items.filter((item) => item.id !== action.id);
      const stillSelected = nextItems.some(
        (i) => i.id === state.selectedCompareId && (i.status === 'done' || i.status === 'optimal')
      );
      const fallback = nextItems.find((i) => i.status === 'done' || i.status === 'optimal');
      return {
        ...state,
        items: nextItems,
        selectedCompareId: stillSelected ? state.selectedCompareId : fallback?.id ?? null,
      };
    }

    case 'REQUEUE_ALL':
      return {
        ...state,
        items: state.items.map((item) => ({
          ...item,
          status: 'queued',
          progress: 0,
          compressedBlob: null,
          compressedSize: null,
          compressedUrl: null,
          compressedDimensions: null,
          compressedMimeType: null,
          error: undefined,
        })),
        selectedCompareId: null,
      };

    case 'CLEAR_ALL':
      return initialState;

    case 'SELECT_COMPARE':
      return {
        ...state,
        selectedCompareId: action.id,
      };

    case 'QUEUE_TICK':
      return {
        ...state,
        queueTick: state.queueTick + 1,
      };

    default:
      return state;
  }
}

async function readImageDimensions(blob: Blob): Promise<Dimensions | null> {
  if (typeof createImageBitmap === 'function') {
    try {
      const bitmap = await createImageBitmap(blob);
      const dims = { width: bitmap.width, height: bitmap.height };
      bitmap.close();
      return dims;
    } catch {
      // Fallback to Image element
    }
  }

  return new Promise((resolve) => {
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      resolve({ width: img.naturalWidth, height: img.naturalHeight });
      URL.revokeObjectURL(url);
    };
    img.onerror = () => {
      resolve(null);
      URL.revokeObjectURL(url);
    };
    img.src = url;
  });
}

interface CompressorContextValue {
  items: PhotoItem[];
  rejectionErrors: string[];
  selectedCompareId: string | null;
  settings: CompressionSettings;
  updateSettings: (patch: Partial<CompressionSettings>) => void;
  resetSettings: () => void;
  addFiles: (files: FileList | File[]) => void;
  cancelPhoto: (id: string) => void;
  retryPhoto: (id: string) => void;
  removePhoto: (id: string) => void;
  clearAll: () => void;
  selectCompare: (id: string) => void;
  dismissErrors: () => void;
}

const CompressorContext = createContext<CompressorContextValue | null>(null);

export const CompressorProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const { settings, updateSettings, resetSettings } = useSettings();
  const { createUrl, revokeUrl, revokeAll } = useObjectUrls();

  const controllersRef = useRef<Map<string, AbortController>>(new Map());
  const activeCountRef = useRef<number>(0);
  const generationRef = useRef<number>(0);
  const settingsRef = useRef<CompressionSettings>(settings);
  const itemsRef = useRef<PhotoItem[]>(state.items);
  const isFirstSettingsRender = useRef<boolean>(true);

  settingsRef.current = settings;
  itemsRef.current = state.items;

  const processItem = useCallback(
    async (item: PhotoItem, taskGeneration: number) => {
      const controller = new AbortController();
      controllersRef.current.set(item.id, controller);
      activeCountRef.current += 1;

      dispatch({ type: 'START_PROCESSING', id: item.id });

      const currentSettings = settingsRef.current;
      const targetMime =
        currentSettings.format === 'same' ? item.mimeType : currentSettings.format;

      const hasTargetSize =
        currentSettings.targetSizeKB !== null && currentSettings.targetSizeKB > 0;

      const commonOnProgress = (p: number) => {
        if (
          generationRef.current === taskGeneration &&
          !controller.signal.aborted
        ) {
          dispatch({ type: 'SET_PROGRESS', id: item.id, progress: p });
        }
      };

      const compressionOptions = {
        useWebWorker: true,
        initialQuality: currentSettings.quality / 100,
        maxWidthOrHeight:
          currentSettings.maxWidth === 'original' ? undefined : currentSettings.maxWidth,
        maxSizeMB: Number.POSITIVE_INFINITY,
        fileType: targetMime,
        signal: controller.signal,
        preserveExif: false,
        onProgress: commonOnProgress,
      };

      try {
        let compressedFile: Blob;
        if (hasTargetSize) {
          const targetBytes = Math.max(512, currentSettings.targetSizeKB! * 1024 - 512);
          compressedFile = await compressToTargetSize(item.file, {
            targetBytes,
            targetMime,
            maxWidthOrHeight:
              currentSettings.maxWidth === 'original' ? undefined : currentSettings.maxWidth,
            initialQuality: currentSettings.quality / 100,
            signal: controller.signal,
            onProgress: commonOnProgress,
          });
        } else {
          try {
            compressedFile = await imageCompression(item.file, compressionOptions);
          } catch (workerErr) {
            if (controller.signal.aborted || generationRef.current !== taskGeneration) {
              throw workerErr;
            }
            compressedFile = await imageCompression(item.file, {
              ...compressionOptions,
              useWebWorker: false,
            });
          }
        }

        if (generationRef.current !== taskGeneration || controller.signal.aborted) {
          return;
        }

        const exceedsTarget =
          hasTargetSize && item.originalSize > currentSettings.targetSizeKB! * 1024;
        const isOptimal =
          !exceedsTarget &&
          targetMime === item.mimeType &&
          compressedFile.size >= item.originalSize * 0.95;

        if (isOptimal) {
          const optimalUrl = createUrl(item.file);
          dispatch({
            type: 'COMPLETE_ITEM',
            id: item.id,
            status: 'optimal',
            compressedBlob: item.file,
            compressedSize: item.originalSize,
            compressedUrl: optimalUrl,
            compressedDimensions: item.originalDimensions,
            compressedMimeType: item.mimeType,
          });
        } else {
          const compressedUrl = createUrl(compressedFile);
          const compressedDimensions = await readImageDimensions(compressedFile);
          if (generationRef.current !== taskGeneration || controller.signal.aborted) {
            revokeUrl(compressedUrl);
            return;
          }
          dispatch({
            type: 'COMPLETE_ITEM',
            id: item.id,
            status: 'done',
            compressedBlob: compressedFile,
            compressedSize: compressedFile.size,
            compressedUrl,
            compressedDimensions,
            compressedMimeType: compressedFile.type || targetMime,
          });
        }
      } catch (err) {
        if (generationRef.current !== taskGeneration) {
          return;
        }
        if (controller.signal.aborted) {
          dispatch({ type: 'FAIL_ITEM', id: item.id, error: 'Dibatalkan' });
          return;
        }
        const message =
          err instanceof Error && err.message ? err.message : 'Gagal memproses foto';
        dispatch({ type: 'FAIL_ITEM', id: item.id, error: message });
      } finally {
        controllersRef.current.delete(item.id);
        activeCountRef.current = Math.max(0, activeCountRef.current - 1);
        dispatch({ type: 'QUEUE_TICK' });
      }
    },
    [createUrl, revokeUrl]
  );

  // Schedule queued items up to MAX_CONCURRENCY
  useEffect(() => {
    const availableSlots = MAX_CONCURRENCY - activeCountRef.current;
    if (availableSlots <= 0) return;

    const queued = state.items.filter(
      (item) => item.status === 'queued' && !controllersRef.current.has(item.id)
    );
    if (queued.length === 0) return;

    const toStart = queued.slice(0, availableSlots);
    const currentGen = generationRef.current;
    for (const item of toStart) {
      void processItem(item, currentGen);
    }
  }, [state.items, state.queueTick, processItem]);

  // Debounce settings changes (300ms) and re-process all photos
  useEffect(() => {
    if (isFirstSettingsRender.current) {
      isFirstSettingsRender.current = false;
      return;
    }

    if (itemsRef.current.length === 0) {
      return;
    }

    const timer = window.setTimeout(() => {
      if (itemsRef.current.length === 0) return;
      generationRef.current += 1;

      controllersRef.current.forEach((ctrl) => ctrl.abort());
      controllersRef.current.clear();
      activeCountRef.current = 0;

      for (const item of itemsRef.current) {
        if (item.compressedUrl) {
          revokeUrl(item.compressedUrl);
        }
      }

      dispatch({ type: 'REQUEUE_ALL' });
    }, 300);

    return () => {
      window.clearTimeout(timer);
    };
  }, [settings, revokeUrl]);

  const addFiles = useCallback(
    (fileList: FileList | File[]) => {
      const { valid, errors } = validateFiles(fileList);
      dispatch({ type: 'SET_REJECTION_ERRORS', errors });

      if (valid.length === 0) return;

      const newItems: PhotoItem[] = valid.map((file) => ({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
        file,
        name: file.name,
        mimeType: file.type,
        originalSize: file.size,
        originalUrl: createUrl(file),
        originalDimensions: null,
        compressedBlob: null,
        compressedSize: null,
        compressedUrl: null,
        compressedDimensions: null,
        compressedMimeType: null,
        status: 'queued',
        progress: 0,
      }));

      dispatch({ type: 'ADD_ITEMS', items: newItems });

      for (const item of newItems) {
        void readImageDimensions(item.file).then((dims) => {
          if (dims) {
            dispatch({ type: 'SET_ORIGINAL_DIMENSIONS', id: item.id, dimensions: dims });
          }
        });
      }
    },
    [createUrl]
  );

  const cancelPhoto = useCallback((id: string) => {
    const controller = controllersRef.current.get(id);
    if (controller) {
      controller.abort();
    } else {
      dispatch({ type: 'FAIL_ITEM', id, error: 'Dibatalkan' });
    }
  }, []);

  const retryPhoto = useCallback(
    (id: string) => {
      const target = itemsRef.current.find((item) => item.id === id);
      if (target?.compressedUrl) {
        revokeUrl(target.compressedUrl);
      }
      dispatch({ type: 'RETRY_ITEM', id });
    },
    [revokeUrl]
  );

  const removePhoto = useCallback(
    (id: string) => {
      const controller = controllersRef.current.get(id);
      if (controller) {
        controller.abort();
        controllersRef.current.delete(id);
      }

      const target = itemsRef.current.find((item) => item.id === id);
      if (target) {
        revokeUrl(target.originalUrl);
        revokeUrl(target.compressedUrl);
      }

      dispatch({ type: 'REMOVE_ITEM', id });
    },
    [revokeUrl]
  );

  const clearAll = useCallback(() => {
    generationRef.current += 1;
    controllersRef.current.forEach((ctrl) => ctrl.abort());
    controllersRef.current.clear();
    activeCountRef.current = 0;
    revokeAll();
    dispatch({ type: 'CLEAR_ALL' });
  }, [revokeAll]);

  const selectCompare = useCallback((id: string) => {
    dispatch({ type: 'SELECT_COMPARE', id });
  }, []);

  const dismissErrors = useCallback(() => {
    dispatch({ type: 'CLEAR_REJECTION_ERRORS' });
  }, []);

  return React.createElement(
    CompressorContext.Provider,
    {
      value: {
        items: state.items,
        rejectionErrors: state.rejectionErrors,
        selectedCompareId: state.selectedCompareId,
        settings,
        updateSettings,
        resetSettings,
        addFiles,
        cancelPhoto,
        retryPhoto,
        removePhoto,
        clearAll,
        selectCompare,
        dismissErrors,
      },
    },
    children
  );
};

export function useCompressor(): CompressorContextValue {
  const ctx = useContext(CompressorContext);
  if (!ctx) {
    throw new Error('useCompressor must be used within CompressorProvider');
  }
  return ctx;
}
