import React from "react";
import { Maximize2, Minimize2, Map } from "lucide-react";

interface MapContainerProps {
  mapRef: React.RefObject<HTMLDivElement | null>;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export function MapContainer({
  mapRef,
  isFullscreen,
  onToggleFullscreen,
}: MapContainerProps) {
  return (
    <div
      className={`relative transition-all duration-500 ease-in-out ${
        isFullscreen
          ? "fixed inset-0 z-50 h-screen w-screen bg-stone-900"
          : "h-[500px] w-full rounded-2xl border border-white/20 bg-stone-50 shadow-md overflow-hidden"
      }`}
    >
      {/* Target element for OpenLayers rendering */}
      <div ref={mapRef} className="h-full w-full" />

      {/* Inline map placeholder banner/overlay (Only when not expanded) */}
      {!isFullscreen && (
        <div className="absolute top-4 left-4 z-10 flex items-center gap-2 rounded-xl border border-white/20 bg-white/70 px-3 py-1.5 text-xs font-semibold text-stone-700 shadow-md backdrop-blur-md">
          <Map size={13} className="text-emerald-600" />
          <span>Modo de Leitura — Expanda para desenhar e editar</span>
        </div>
      )}

      {/* Fullscreen Expand/Minimize Toggle Button */}
      <button
        onClick={onToggleFullscreen}
        title={isFullscreen ? "Minimizar Mapa" : "Expandir Mapa"}
        className={`absolute z-30 group flex h-10 items-center justify-center gap-2 rounded-xl border border-white/20 bg-green-800 px-3 text-white shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-[1.03] hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 active:scale-[0.97] cursor-pointer ${
          isFullscreen ? "top-4 right-4" : "bottom-4 right-4"
        }`}
      >
        {isFullscreen ? (
          <>
            <Minimize2
              size={16}
              className="transition-transform duration-300 group-hover:scale-110"
            />
            <span className="text-xs font-semibold">Minimizar</span>
          </>
        ) : (
          <>
            <Maximize2
              size={16}
              className="transition-transform duration-300 group-hover:scale-110"
            />
            <span className="text-xs font-semibold">Expandir Mapa</span>
          </>
        )}
      </button>
    </div>
  );
}
