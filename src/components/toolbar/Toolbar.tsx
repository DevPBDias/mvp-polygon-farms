import { PenLine, Trash2 } from "lucide-react";

interface ToolbarProps {
  onDraw: () => void;
  onClear: () => void;
}

export function Toolbar({ onDraw, onClear }: ToolbarProps) {
  return (
    <div className="absolute left-1/2 top-4 z-10 -translate-x-1/2 flex gap-1.5 rounded-2xl border border-white/20 bg-white/70 p-1.5 shadow-[0_8px_32px_rgba(0,0,0,0.12)] backdrop-blur-md">
      <button
        onClick={onDraw}
        title="Desenhar Fazenda"
        className="group flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600/90 text-white shadow-[0_2px_8px_rgba(5,150,105,0.4)] transition-all duration-300 ease-in-out hover:scale-[1.05] hover:bg-emerald-600 hover:shadow-[0_4px_16px_rgba(5,150,105,0.5)] active:scale-[0.95] cursor-pointer"
      >
        <PenLine
          size={16}
          className="transition-transform duration-300 group-hover:-rotate-6"
        />
      </button>

      <button
        onClick={onClear}
        title="Limpar Área"
        className="group flex h-10 w-10 items-center justify-center rounded-xl bg-white/60 text-stone-600 shadow-[0_2px_8px_rgba(0,0,0,0.06)] transition-all duration-300 ease-in-out hover:scale-[1.05] hover:bg-rose-50 hover:text-rose-600 hover:shadow-[0_4px_16px_rgba(225,29,72,0.15)] active:scale-[0.95] cursor-pointer"
      >
        <Trash2
          size={16}
          className="transition-transform duration-300 group-hover:rotate-6"
        />
      </button>
    </div>
  );
}
