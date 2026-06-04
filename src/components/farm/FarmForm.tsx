import React, { useState } from "react";
import { PlusCircle, FileText } from "lucide-react";

interface FarmFormProps {
  onSubmit: (name: string) => void;
  isLoading?: boolean;
}

export function FarmForm({ onSubmit, isLoading }: FarmFormProps) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError("O nome da fazenda é obrigatório.");
      return;
    }
    if (trimmed.length < 3) {
      setError("O nome deve ter no mínimo 3 caracteres.");
      return;
    }
    setError("");
    onSubmit(trimmed);
    setName("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 rounded-2xl border border-white/20 bg-white/70 p-4 shadow-[0_8px_32px_rgba(0,0,0,0.12)] backdrop-blur-md"
    >
      <div className="flex items-center gap-2 border-b border-black/5 pb-2">
        <FileText size={14} className="text-stone-500" />
        <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-500">
          Salvar Fazenda
        </h3>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="farmName" className="text-xs font-medium text-stone-500">
          Nome da Fazenda
        </label>
        <input
          id="farmName"
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (error) setError("");
          }}
          placeholder="Ex: Fazenda Santa Maria"
          className="rounded-xl border border-stone-200 bg-white/80 px-3 py-2 text-sm text-stone-800 outline-none transition-all focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50"
        />
        {error && <span className="text-[10px] font-semibold text-rose-500">{error}</span>}
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="group flex items-center justify-center gap-2 w-full rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-emerald-700 active:scale-[0.98] disabled:opacity-50 cursor-pointer"
      >
        <PlusCircle size={15} />
        Salvar no Banco
      </button>
    </form>
  );
}
