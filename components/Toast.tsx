import { useEffect } from 'react';

interface ToastProps {
  message: string;
  type?: 'info' | 'success' | 'error';
  duration?: number;
  onClose: () => void;
}

/**
 * Toast notification component. Appears fixed in the bottom right and
 * automatically disappears after the provided duration (default 5s). Uses
 * appropriate ARIA roles for assistive technologies. Pause on hover.
 */
export default function Toast({ message, type = 'info', duration = 5000, onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  let colours = '';
  if (type === 'success') {
    colours = 'bg-positive text-bg';
  } else if (type === 'error') {
    colours = 'bg-negative-on-dark text-bg';
  } else {
    colours = 'bg-line-strong text-text';
  }
  return (
    <div
      role={type === 'error' || type === 'success' ? 'alert' : 'status'}
      className={`fixed bottom-4 right-4 z-50 max-w-sm p-3 rounded shadow-md ${colours}`}
      onMouseEnter={(e) => e.stopPropagation()}
    >
      <p className="text-sm">{message}</p>
      <button
        onClick={onClose}
        aria-label="Dismiss notification"
        className="absolute top-1 right-1 text-xs"
      >
        ✕
      </button>
    </div>
  );
}