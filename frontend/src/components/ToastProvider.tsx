"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { Toast, type ToastMessage } from "./Toast";

const SUCCESS_TIME_IN_MS = 5000;

const ToastContext = createContext<(toast: ToastMessage | null) => void>(() => {});

// Any component inside ToastProvider can call: const showToast = useToast()
// showToast(null) closes the current toast
export function useToast() {
  return useContext(ToastContext);
}

// Lives in the layout, so a toast stays on screen when the page changes
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<ToastMessage | null>(null);

  // Success messages close by themselves. Errors stay until they are closed.
  useEffect(() => {
    if (toast?.kind !== "success") return;

    const timer = setTimeout(() => setToast(null), SUCCESS_TIME_IN_MS);
    return () => clearTimeout(timer);
  }, [toast]);

  return (
    <ToastContext value={setToast}>
      {children}
      <Toast toast={toast} onClose={() => setToast(null)} />
    </ToastContext>
  );
}
