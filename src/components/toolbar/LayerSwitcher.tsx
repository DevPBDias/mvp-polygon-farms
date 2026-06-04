import { Map as MapIcon, Globe } from "lucide-react";

export type MapLayerType = "osm" | "satellite";

interface LayerSwitcherProps {
  currentLayer: MapLayerType;
  onChangeLayer: (layerType: MapLayerType) => void;
}

export function LayerSwitcher({ currentLayer, onChangeLayer }: LayerSwitcherProps) {
  return (
    <div className="absolute bottom-4 left-4 z-10 flex items-center gap-1.5 rounded-2xl border border-white/20 bg-white/70 p-1.5 shadow-[0_8px_32px_rgba(0,0,0,0.12)] backdrop-blur-md">
      <button
        onClick={() => onChangeLayer("osm")}
        className={`flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold tracking-wide transition-all duration-300 cursor-pointer ${
          currentLayer === "osm"
            ? "bg-emerald-600 text-white shadow-sm"
            : "text-stone-600 hover:bg-white/50"
        }`}
      >
        <MapIcon size={13} />
        Mapa
      </button>

      <button
        onClick={() => onChangeLayer("satellite")}
        className={`flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold tracking-wide transition-all duration-300 cursor-pointer ${
          currentLayer === "satellite"
            ? "bg-emerald-600 text-white shadow-sm"
            : "text-stone-600 hover:bg-white/50"
        }`}
      >
        <Globe size={13} />
        Satélite
      </button>
    </div>
  );
}
