import { Farm } from "@/types/farm.types";
import { List, MapPin, Trash2, Calendar, ChevronRight } from "lucide-react";

interface FarmListProps {
  farms: Farm[];
  onSelectFarm: (farm: Farm) => void;
  onDeleteFarm: (id: string) => void;
  selectedFarmId?: string;
}

export function FarmList({
  farms,
  onSelectFarm,
  onDeleteFarm,
  selectedFarmId,
}: FarmListProps) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-white/20 bg-white/70 p-4 shadow-[0_8px_32px_rgba(0,0,0,0.12)] backdrop-blur-md max-h-[320px] overflow-y-auto w-72">
      <div className="flex items-center gap-2 border-b border-black/5 pb-2">
        <List size={14} className="text-stone-500" />
        <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-500">
          Fazendas Salvas ({farms.length})
        </h3>
      </div>

      {farms.length === 0 ? (
        <p className="text-center py-6 text-xs text-stone-400 italic">
          Nenhuma fazenda salva ainda.
        </p>
      ) : (
        <div className="flex flex-col gap-2">
          {farms.map((farm) => {
            const isSelected = selectedFarmId === farm.id;
            const formattedDate = new Date(farm.createdAt).toLocaleDateString("pt-BR", {
              day: "2-digit",
              month: "2-digit",
            });

            return (
              <div
                key={farm.id}
                onClick={() => onSelectFarm(farm)}
                className={`group flex items-center justify-between rounded-xl p-2.5 transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? "bg-emerald-600/10 border border-emerald-500/25 shadow-sm"
                    : "bg-white/40 border border-transparent hover:bg-white hover:shadow-sm"
                }`}
              >
                <div className="flex flex-col gap-0.5 min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isSelected ? "bg-emerald-500" : "bg-stone-300"
                      }`}
                    />
                    <h4 className="text-xs font-bold text-stone-700 truncate group-hover:text-stone-900">
                      {farm.name}
                    </h4>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-stone-400">
                    <span className="font-semibold text-stone-500">
                      {farm.area.toFixed(1)} ha
                    </span>
                    <span>•</span>
                    <span>{farm.perimeter.toFixed(1)} km</span>
                    <span>•</span>
                    <span className="flex items-center gap-0.5">
                      <Calendar size={10} />
                      {formattedDate}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1 pl-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteFarm(farm.id);
                    }}
                    title="Excluir Fazenda"
                    className="p-1.5 rounded-lg text-stone-400 hover:bg-rose-50 hover:text-rose-600 transition-colors cursor-pointer"
                  >
                    <Trash2 size={13} />
                  </button>
                  <ChevronRight
                    size={14}
                    className="text-stone-400 transition-transform group-hover:translate-x-0.5"
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
