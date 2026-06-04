"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { CheckCircle, AlertCircle, Info, X } from "lucide-react";

export type ToastType = "success" | "error" | "info";

interface ToastMessage {
  id: string;
  message: string;
  type: ToastType;
}

interface ToastContextType {
  toast: (message: string, type?: ToastType) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toast = useCallback((message: string, type: ToastType = "success") => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);

    // Auto-remove toast after 3.5 seconds
    setTimeout(() => {
      removeToast(id);
    }, 3500);
  }, [removeToast]);

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      
      {/* Toast container floating in top-right corner */}
      <div className="fixed top-6 right-6 z-[9999] flex flex-col gap-2.5 max-w-sm w-full pointer-events-none">
        {toasts.map((t) => {
          let Icon = CheckCircle;
          let borderClass = "border-emerald-500/20";
          let bgClass = "bg-emerald-50/90 text-emerald-800";
          let iconColor = "text-emerald-600";

          if (t.type === "error") {
            Icon = AlertCircle;
            borderClass = "border-rose-500/20";
            bgClass = "bg-rose-50/90 text-rose-800";
            iconColor = "text-rose-600";
          } else if (t.type === "info") {
            Icon = Info;
            borderClass = "border-sky-500/20";
            bgClass = "bg-sky-50/90 text-sky-850";
            iconColor = "text-sky-600";
          }

          return (
            <div
              key={t.id}
              className={`pointer-events-auto flex items-center justify-between gap-3 rounded-2xl border ${borderClass} ${bgClass} p-4 shadow-[0_8px_30px_rgba(0,0,0,0.08)] backdrop-blur-md animate-in slide-in-from-top-5 fade-in duration-300`}
            >
              <div className="flex items-center gap-3">
                <Icon size={18} className={`shrink-0 ${iconColor}`} />
                <span className="text-xs font-semibold leading-tight">{t.message}</span>
              </div>
              <button
                onClick={() => removeToast(t.id)}
                className="text-stone-400 hover:text-stone-600 transition-colors p-0.5 rounded-lg hover:bg-white/50 cursor-pointer"
              >
                <X size={14} />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}
