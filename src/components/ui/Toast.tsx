import { useToastStore } from '../../store/toastStore';
import type { ToastVariant } from '../../types';

const VARIANT_STYLES: Record<ToastVariant, string> = {
  success: 'bg-ink-900 ring-mint-400/40 text-white',
  error: 'bg-ink-900 ring-rose-400/40 text-white',
  info: 'bg-ink-900 ring-violet-400/40 text-white',
};

const VARIANT_ICON: Record<ToastVariant, string> = {
  success: '●',
  error: '●',
  info: '●',
};

const VARIANT_DOT_COLOR: Record<ToastVariant, string> = {
  success: 'text-mint-400',
  error: 'text-rose-400',
  info: 'text-violet-300',
};

export function ToastContainer() {
  const toasts = useToastStore((s) => s.toasts);
  const dismissToast = useToastStore((s) => s.dismissToast);

  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-4 right-4 z-50 flex w-full max-w-sm flex-col gap-2 sm:bottom-6 sm:right-6"
      role="region"
      aria-label="Notifications"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          role="status"
          aria-live="polite"
          className={`flex items-start gap-2.5 rounded-xl px-4 py-3 shadow-popover ring-1 ${VARIANT_STYLES[toast.variant]}`}
        >
          <span className={`mt-0.5 text-xs ${VARIANT_DOT_COLOR[toast.variant]}`} aria-hidden="true">
            {VARIANT_ICON[toast.variant]}
          </span>
          <p className="flex-1 text-sm leading-snug">{toast.message}</p>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            className="focus-ring -m-1 rounded p-1 text-white/60 hover:text-white"
            aria-label="Dismiss notification"
          >
            <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
              <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 10-1.06-1.06L10 8.94 6.28 5.22z" />
            </svg>
          </button>
        </div>
      ))}
    </div>
  );
}
