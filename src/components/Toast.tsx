import React, { useEffect } from 'react';
import { IconCheck, IconX } from './Icons';

export interface ToastMessage {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  text: string;
}

interface ToastProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const Toast: React.FC<ToastProps> = ({ toasts, onDismiss }) => {
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onDismiss={onDismiss} />
      ))}
    </div>
  );
};

const ToastItem: React.FC<{ toast: ToastMessage; onDismiss: (id: string) => void }> = ({
  toast,
  onDismiss,
}) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onDismiss(toast.id);
    }, 4000);
    return () => clearTimeout(timer);
  }, [toast.id, onDismiss]);

  const borderStyles = {
    info: 'border-neutral-300 dark:border-neutral-700',
    success: 'border-emerald-500/40 dark:border-emerald-500/30',
    warning: 'border-amber-500/40 dark:border-amber-500/30',
    error: 'border-red-500/40 dark:border-red-500/30',
  };

  const badgeStyles = {
    info: 'bg-[#0052ff] text-white',
    success: 'bg-emerald-600 text-white',
    warning: 'bg-amber-600 text-white',
    error: 'bg-red-600 text-white',
  };

  return (
    <div
      className={`pointer-events-auto flex items-start justify-between gap-3 p-3 rounded-md border shadow-lg bg-white dark:bg-[#18191c] text-neutral-900 dark:text-neutral-100 transition-all ${borderStyles[toast.type]}`}
      role="alert"
    >
      <div className="flex items-start gap-2.5 min-w-0">
        <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] shrink-0 mt-0.5 font-bold ${badgeStyles[toast.type]}`}>
          {toast.type === 'success' ? '✓' : toast.type === 'error' ? '✕' : '!'}
        </span>
        <p className="text-xs font-mono leading-relaxed break-words">{toast.text}</p>
      </div>

      <button
        type="button"
        onClick={() => onDismiss(toast.id)}
        className="p-1 text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 transition-colors cursor-pointer shrink-0"
        aria-label="Tutup notifikasi"
      >
        <IconX size={14} />
      </button>
    </div>
  );
};
