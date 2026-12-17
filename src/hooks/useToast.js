import { createContext, useContext, ReactNode, useState } from 'react';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

export type ToastOptions = {
  type: ToastType;
  message: string;
  duration?: number;
};

const ToastContext = createContext<{
  showToast: (options: ToastOptions) => void;
  dismiss: (toastId: string) => void;
} | null>(null);

export const useToast = () => useContext(ToastContext);

if (process.env.NODE_ENV === 'development') {
  // eslint-disable-next-line no-unused-vars
  global.useToast = useToast;
}
