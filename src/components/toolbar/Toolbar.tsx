import { PenLine, Trash2 } from "lucide-react";

interface ToolbarProps {
  onDraw: () => void;
  onClear: () => void;
}

export function Toolbar({ onDraw, onClear }: ToolbarProps) {
  return (
    <div className="absolute left-4 top-4 z-10 flex gap-2 rounded-2xl border border-white/20 bg-white/70 p-2 shadow-[0_8px_32px_rgba(0,0,0,0.12)] backdrop-blur-md">
      <button
        onClick={onDraw}
        className="group flex items-center gap-2 rounded-xl bg-emerald-600/90 px-4 py-2.5 text-sm font-medium text-white shadow-[0_2px_8px_rgba(5,150,105,0.4)] transition-all duration-300 ease-in-out hover:scale-[1.03] hover:bg-emerald-600 hover:shadow-[0_4px_16px_rgba(5,150,105,0.5)] active:scale-[0.98] cursor-pointer"
      >
        <PenLine
          size={15}
          className="transition-transform duration-300 group-hover:-rotate-6"
        />
        Desenhar Fazenda
      </button>

      <button
        onClick={onClear}
        className="group flex items-center gap-2 rounded-xl bg-white/60 px-4 py-2.5 text-sm font-medium text-stone-600 shadow-[0_2px_8px_rgba(0,0,0,0.06)] transition-all duration-300 ease-in-out hover:scale-[1.03] hover:bg-rose-50 hover:text-rose-600 hover:shadow-[0_4px_16px_rgba(225,29,72,0.15)] active:scale-[0.98] cursor-pointer"
      >
        <Trash2
          size={15}
          className="transition-transform duration-300 group-hover:rotate-6"
        />
        Limpar Área
      </button>
    </div>
  );
}
