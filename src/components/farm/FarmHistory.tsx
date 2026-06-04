import { Farm } from "@/types/farm.types";
import { History, Calendar } from "lucide-react";

interface FarmHistoryProps {
  farms: Farm[];
}

export function FarmHistory({ farms }: FarmHistoryProps) {
  // Ordena mais recente primeiro
  const sortedFarms = [...farms].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-white/20 bg-white/70 p-4 shadow-[0_8px_32px_rgba(0,0,0,0.12)] backdrop-blur-md max-h-[220px] overflow-y-auto w-72">
      <div className="flex items-center gap-2 border-b border-black/5 pb-2">
        <History size={14} className="text-stone-500" />
        <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-500">
          Histórico de Atividades
        </h3>
      </div>

      {sortedFarms.length === 0 ? (
        <p className="text-center py-6 text-xs text-stone-400 italic">
          Sem atividades recentes.
        </p>
      ) : (
        <div className="flex flex-col gap-2.5">
          {sortedFarms.map((farm) => {
            const date = new Date(farm.createdAt);
            const formattedDateTime = `${date.toLocaleDateString("pt-BR")} ${date.toLocaleTimeString("pt-BR", {
              hour: "2-digit",
              minute: "2-digit",
            })}`;

            return (
              <div key={`hist-${farm.id}`} className="flex flex-col gap-0.5 border-l-2 border-emerald-500/30 pl-2.5">
                <span className="text-xs font-bold text-stone-700">{farm.name}</span>
                <div className="flex items-center justify-between text-[9px] text-stone-400 font-medium">
                  <span>Área: {farm.area.toFixed(2)} ha</span>
                  <span className="flex items-center gap-0.5">
                    <Calendar size={8} />
                    {formattedDateTime}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
