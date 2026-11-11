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
    <div
      aria-live="polite"
      className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-[calc(100%-2rem)] sm:w-full pointer-events-none"
    >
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
    }, 4500);
    return () => clearTimeout(timer);
  }, [toast.id, onDismiss]);

  const borderStyles = {
    info: 'border-[#e4e4e1] dark:border-[#282a2e]',
    success: 'border-emerald-500/40 dark:border-emerald-500/40',
    warning: 'border-amber-500/40 dark:border-amber-500/40',
    error: 'border-red-500/40 dark:border-red-500/40',
  };

  const badgeStyles = {
    info: 'bg-[#0052ff] dark:bg-[#3b82f6] text-white',
    success: 'bg-emerald-600 dark:bg-emerald-500 text-white',
    warning: 'bg-amber-600 dark:bg-amber-500 text-white',
    error: 'bg-red-600 dark:bg-red-500 text-white',
  };

  return (
    <div
      className={`pointer-events-auto flex items-start justify-between gap-3 p-3.5 rounded-lg border shadow-lg bg-white dark:bg-[#18191c] text-[#111214] dark:text-[#f4f4f6] transition-all ${borderStyles[toast.type]}`}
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
        className="min-h-[32px] min-w-[32px] flex items-center justify-center -mr-1 -mt-1 p-1 text-[#8a8d94] hover:text-[#111214] dark:text-[#63656c] dark:hover:text-[#f4f4f6] transition-colors"
        aria-label="Tutup notifikasi"
      >
        <IconX size={14} />
      </button>
    </div>
  );
};
