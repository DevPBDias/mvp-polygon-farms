import { MapPin, Navigation } from "lucide-react";

interface CoordinatesPanelProps {
  coordinates: [number, number][];
}

export function CoordinatesPanel({ coordinates }: CoordinatesPanelProps) {
  if (coordinates.length === 0) {
    return null;
  }

  // Remove o último vértice se for idêntico ao primeiro (comum em anéis externos do OL)
  // para exibir apenas os vértices únicos reais.
  const displayCoords = [...coordinates];
  if (
    displayCoords.length > 1 &&
    displayCoords[0][0] === displayCoords[displayCoords.length - 1][0] &&
    displayCoords[0][1] === displayCoords[displayCoords.length - 1][1]
  ) {
    displayCoords.pop();
  }

  return (
    <div className="absolute top-48 right-4 z-10 w-64 overflow-hidden rounded-2xl border border-white/20 bg-white/70 shadow-[0_8px_32px_rgba(0,0,0,0.12)] backdrop-blur-md">
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-black/5 bg-white/40 px-4 py-3">
        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-600/10">
          <Navigation size={14} className="text-emerald-700 -rotate-45" />
        </div>
        <h2 className="text-sm font-semibold tracking-tight text-stone-800">
          Coordenadas dos Vértices ({displayCoords.length})
        </h2>
      </div>

      {/* List */}
      <div className="max-h-[220px] overflow-y-auto p-2 flex flex-col gap-1">
        {displayCoords.map((coord, index) => {
          const [lat, lng] = coord;
          return (
            <div
              key={index}
              className="flex items-center justify-between rounded-xl px-3 py-2 transition-colors duration-200 hover:bg-black/[0.03]"
            >
              <div className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-md bg-white/80 text-[10px] font-bold text-stone-400 shadow-sm">
                  {index + 1}
                </span>
                <span className="text-[10px] font-semibold text-stone-500">Vértice {index + 1}</span>
              </div>
              <div className="flex flex-col items-end gap-0.5 text-[10px] font-medium text-stone-700 tabular-nums">
                <span>Lat: {lat.toFixed(5)}</span>
                <span className="text-stone-400">Lng: {lng.toFixed(5)}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
