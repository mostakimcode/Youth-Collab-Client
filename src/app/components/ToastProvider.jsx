"use client";

import { createContext, useCallback, useContext, useState } from "react";
import { CheckCircle2, CircleAlert, Info, X } from "lucide-react";

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = "success") => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((current) => [...current, { id, message, type }]);
    window.setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id));
    }, 4200);
  }, []);

  const dismissToast = (id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="pointer-events-none fixed right-4 top-20 z-[100] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-3" aria-live="polite">
        {toasts.map((toast) => {
          const Icon = toast.type === "error" ? CircleAlert : toast.type === "info" ? Info : CheckCircle2;
          return (
            <div key={toast.id} className={`pointer-events-auto flex items-start gap-3 rounded-2xl border bg-white p-4 shadow-xl dark:bg-slate-900 ${toast.type === "error" ? "border-rose-200 dark:border-rose-900" : "border-emerald-100 dark:border-emerald-900"}`}>
              <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${toast.type === "error" ? "text-rose-600" : "text-emerald-600"}`} />
              <p className="flex-1 text-sm font-medium text-slate-700 dark:text-slate-100">{toast.message}</p>
              <button onClick={() => dismissToast(toast.id)} aria-label="Dismiss notification" className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800">
                <X className="h-4 w-4" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast must be used inside ToastProvider");
  return context;
}
