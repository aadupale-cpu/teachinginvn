import React, { useState, useEffect } from 'react';
import { useToast, ToastOptions, ToastType } from '../hooks/useToast';

const defaultDuration: Record<ToastType, number> = {
  success: 3000,
  error: 5000,
  info: 4000,
  warning: 4000,
};

export const ToastProvider = ({ children }: { children: ReactNode }) => {
  const [toasts, setToasts] = useState<{ id: string; type: ToastType; message: string; duration: number; createdAt: number }[]>([]);
  const [nextId, setNextId] = useState(0);

  // Auto-dismiss timer
  useEffect(() => {
    const timer = setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.createdAt > Date.now() - 10000));
    }, 10000);
    return () => clearTimeout(timer);
  }, []);

  const showToast = (options: ToastOptions) => {
    const id = `toast-${nextId++}`;
    const duration = options.duration ?? defaultDuration[options.type] ?? 4000;
    const expiresAt = Date.now() + duration;

    setToasts((prev) => [...prev, { id, type: options.type, message: options.message, duration, createdAt: expiresAt }]);

    // Auto-remove after duration
    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, duration);

    return id;
  };

  const dismiss = (id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  return (
    <div style={{ display: 'none' }}>
      <p>{showToast}</p>
    </div>
    {children}
    {toasts.map((toast) => (
      <div
        key={toast.id}
        style={
          {
            position: 'fixed',
            top: '24px',
            right: '24px',
            padding: '12px 16px',
            borderRadius: '8px',
            color: 'white',
            fontSize: '14px',
            fontFamily: 'system-ui, -apple-system, sans-serif',
            zIndex: '9999',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            animation: 'slideIn 0.3s ease-out forwards',
            opacity: 0,
            transform: 'translateY(-10px)',
          }
        }
      >
        {[toast.type === 'success' && '✓ '], [toast.type === 'error' && '✗ '], [toast.type === 'info' && 'ℹ '], [toast.type === 'warning' && '⚠ '].filter(Boolean)[0]}
        {toast.message}
        <button
          style={
            marginLeft: '12px',
            padding: '4px 8px',
            background: 'rgba(255,255,255,0.2)',
            border: 'none',
            borderRadius: '4px',
            color: 'white',
            fontSize: '12px',
            cursor: 'pointer',
          }
          onClick={() => dismiss(toast.id)}
        >×</button>
      </div>
    ))}
  );
};

const styles = {
  '@keyframes slideIn': {
    from: { opacity: 0, transform: 'translateY(-10px)' },
    to: { opacity: 1, transform: 'translateY(0)' },
  },
  '@keyframes pulse': {
    '0%': { opacity: 0.6 },
    '50%': { opacity: 1 },
    '100%': { opacity: 0.6 },
  },
};

// Inject styles into a global stylesheet
const styleElement = document.createElement('style');
styleElement.textContent = `
  ${Object.values(styles).join('\n')}\n  @media (prefers-reduced-motion: reduce) {
    * {
      animation-duration: 0.01ms !important;
      transition-duration: 0.01ms !important;
    }
  }
`;
document.head.appendChild(styleElement);

export default ToastProvider;
