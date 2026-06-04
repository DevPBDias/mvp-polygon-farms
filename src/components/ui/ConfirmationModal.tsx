"use client";

import { AlertTriangle } from "lucide-react";

interface ConfirmationModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmationModal({
  isOpen,
  title,
  message,
  onConfirm,
  onCancel,
}: ConfirmationModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="w-full max-w-md rounded-3xl border border-white/20 bg-white/90 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.15)] backdrop-blur-md animate-in zoom-in-95 duration-200">
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 border border-rose-100 shadow-[0_4px_12px_rgba(225,29,72,0.1)]">
            <AlertTriangle size={18} />
          </div>
          <div>
            <h3 className="text-sm font-bold text-stone-850 sm:text-base">{title}</h3>
            <p className="mt-2 text-xs text-stone-550 leading-relaxed sm:text-sm">{message}</p>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            onClick={onCancel}
            className="rounded-xl border border-stone-200 bg-white px-4 py-2 text-xs font-semibold text-stone-600 shadow-[0_2px_6px_rgba(0,0,0,0.02)] transition-all hover:bg-stone-50 active:scale-[0.98] cursor-pointer"
          >
            Cancelar
          </button>
          <button
            onClick={onConfirm}
            className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white shadow-[0_4px_12px_rgba(225,29,72,0.2)] transition-all hover:bg-rose-700 active:scale-[0.98] cursor-pointer"
          >
            Confirmar Exclusão
          </button>
        </div>
      </div>
    </div>
  );
}
