import React from 'react';
import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';
import { useDirectory } from '../store/useDirectoryStore';

export const ToastStack: React.FC = () => {
  const { toasts, dismissToast } = useDirectory();

  if (toasts.length === 0) return null;

  return (
    <div className="pointer-events-none fixed right-4 bottom-4 z-[60] flex w-full max-w-sm flex-col gap-2">
      {toasts.map((toast) => {
        const icon =
          toast.tone === 'success' ? (
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0F766E]" />
          ) : toast.tone === 'warning' ? (
            <AlertTriangle className="h-4 w-4 shrink-0 text-[#B45309]" />
          ) : (
            <Info className="h-4 w-4 shrink-0 text-[#1E3A5F]" />
          );
        return (
          <div
            key={toast.id}
            className="pointer-events-auto flex items-start gap-2.5 rounded-xl border border-[#E6E4DD] bg-white p-3.5 shadow-lg animate-modal-in"
          >
            {icon}
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-[#18181B]">{toast.title}</p>
              {toast.description && (
                <p className="mt-0.5 text-[11px] text-[#52525B]">{toast.description}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="rounded p-0.5 text-[#71717A] hover:bg-[#F0EFE9] cursor-pointer"
              aria-label="Dismiss notification"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
