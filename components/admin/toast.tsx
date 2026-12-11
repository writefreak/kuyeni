"use client";

import { useCallback, useEffect, useState } from "react";
import { AlertCircle, CheckCircle2, X } from "lucide-react";

export type ToastType = "success" | "error";

export interface ToastState {
  id: number;
  type: ToastType;
  message: string;
}

export function useToast(duration = 4000) {
  const [toast, setToast] = useState<ToastState | null>(null);

  const showToast = useCallback((type: ToastType, message: string) => {
    setToast({ id: Date.now(), type, message });
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), duration);
    return () => clearTimeout(timer);
  }, [toast, duration]);

  return { toast, showToast, dismissToast };
}

interface ToastProps {
  toast: ToastState | null;
  onDismiss: () => void;
}

export default function Toast({ toast, onDismiss }: ToastProps) {
  if (!toast) return null;

  const isSuccess = toast.type === "success";
  const Icon = isSuccess ? CheckCircle2 : AlertCircle;

  return (
    <div
      role={isSuccess ? "status" : "alert"}
      aria-live={isSuccess ? "polite" : "assertive"}
      className="fixed inset-x-4 bottom-4 z-50 flex items-start gap-3 rounded-2xl border border-border bg-surface p-4 shadow-lg sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-96"
    >
      <Icon
        className={`mt-0.5 h-5 w-5 shrink-0 ${
          isSuccess ? "text-emerald-600" : "text-red-600"
        }`}
      />
      <p className="flex-1 text-sm font-medium leading-snug text-text-primary">
        {toast.message}
      </p>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="-m-1 rounded-lg p-1 text-text-secondary transition-colors hover:bg-bg-secondary hover:text-text-primary cursor-pointer"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
