interface ToolbarProps {
  onDraw: () => void;
  onClear: () => void;
}

export function Toolbar({ onDraw, onClear }: ToolbarProps) {
  return (
    <div className="absolute left-4 top-4 z-10 flex gap-2 rounded bg-white p-4 shadow">
      <button
        onClick={onDraw}
        className="rounded bg-blue-600 px-4 py-2 text-white"
      >
        Desenhar Fazenda
      </button>

      <button
        onClick={onClear}
        className="rounded bg-red-600 px-4 py-2 text-white"
      >
        Limpar Área
      </button>
    </div>
  );
}
