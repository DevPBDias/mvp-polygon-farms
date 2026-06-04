import { Sprout, Layers } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-stone-200/80 bg-green-100 px-6 py-4 shadow-[0_2px_12px_rgba(0,0,0,0.02)] transition-all duration-300">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600/90 text-white shadow-[0_4px_12px_rgba(5,150,105,0.25)]">
            <Sprout size={20} className="animate-pulse" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-stone-900 sm:text-xl">
              TerraMetrics{" "}
              <span className="text-emerald-600 font-medium text-xs bg-emerald-50 px-2 py-0.5 rounded-full ml-1.5 border border-emerald-100">
                MVP
              </span>
            </h1>
            <p className="text-xs text-stone-500 font-medium">
              Plataforma de Medição de Fazendas
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-semibold text-stone-600 shadow-sm">
          <Layers size={13} className="text-emerald-600" />
          <span>Sistema de Coordenadas WGS84</span>
        </div>
      </div>
    </header>
  );
}
