"use client";

import { useState } from "react";
import { Farm } from "@/types/farm.types";
import { List, History, Trash2, ChevronRight, Calendar, Layers } from "lucide-react";
import { WmsLayersPanel } from "@/components/toolbar/WmsLayersPanel";

interface SidePanelProps {
  farms: Farm[];
  onSelectFarm: (farm: Farm) => void;
  onDeleteFarm: (id: string) => void;
  selectedFarmId?: string;
  /** Ids das camadas WMS atualmente ativas */
  activeLayers: Set<string>;
  /** Callback para ligar/desligar uma camada WMS pelo id */
  onToggleLayer: (id: string) => void;
}

export function SidePanel({
  farms,
  onSelectFarm,
  onDeleteFarm,
  selectedFarmId,
  activeLayers,
  onToggleLayer,
}: SidePanelProps) {
  const [activeTab, setActiveTab] = useState<"list" | "history" | "layers">("list");

  const sortedFarms = [...farms].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return (
    <div className="flex flex-col rounded-2xl border border-white/20 bg-white/70 shadow-[0_8px_32px_rgba(0,0,0,0.12)] backdrop-blur-md overflow-hidden w-72">
      {/* Tab Header */}
      <div className="flex border-b border-black/5 bg-white/40">
        <button
          onClick={() => setActiveTab("list")}
          className={`flex flex-1 items-center justify-center gap-1.5 px-3 py-3 text-xs font-semibold transition-all duration-200 cursor-pointer ${
            activeTab === "list"
              ? "text-emerald-700 border-b-2 border-emerald-600"
              : "text-stone-500 hover:text-stone-700"
          }`}
        >
          <List size={13} />
          Fazendas ({farms.length})
        </button>
        <button
          onClick={() => setActiveTab("history")}
          className={`flex flex-1 items-center justify-center gap-1.5 px-3 py-3 text-xs font-semibold transition-all duration-200 cursor-pointer ${
            activeTab === "history"
              ? "text-emerald-700 border-b-2 border-emerald-600"
              : "text-stone-500 hover:text-stone-700"
          }`}
        >
          <History size={13} />
          Histórico
        </button>
        <button
          onClick={() => setActiveTab("layers")}
          className={`flex flex-1 items-center justify-center gap-1.5 px-3 py-3 text-xs font-semibold transition-all duration-200 cursor-pointer ${
            activeTab === "layers"
              ? "text-emerald-700 border-b-2 border-emerald-600"
              : "text-stone-500 hover:text-stone-700"
          }`}
        >
          <Layers size={13} />
          Camadas
          {activeLayers.size > 0 && (
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-600 text-[9px] font-bold text-white">
              {activeLayers.size}
            </span>
          )}
        </button>
      </div>

      {/* Tab Content */}
      <div className="max-h-[380px] overflow-y-auto p-3">
        {activeTab === "layers" ? (
          <WmsLayersPanel activeLayers={activeLayers} onToggleLayer={onToggleLayer} />
        ) : activeTab === "list" ? (
          farms.length === 0 ? (
            <p className="text-center py-8 text-xs text-stone-400 italic">
              Nenhuma fazenda salva ainda.
            </p>
          ) : (
            <div className="flex flex-col gap-1.5">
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
                    className={`group flex items-center justify-between rounded-xl p-2.5 transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? "bg-emerald-600/10 border border-emerald-500/25 shadow-sm"
                        : "bg-white/40 border border-transparent hover:bg-white hover:shadow-sm"
                    }`}
                  >
                    <div className="flex flex-col gap-0.5 min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`h-2 w-2 rounded-full shrink-0 ${
                            isSelected ? "bg-emerald-500" : "bg-stone-300"
                          }`}
                        />
                        <h4 className="text-xs font-bold text-stone-700 truncate group-hover:text-stone-900">
                          {farm.name}
                        </h4>
                      </div>
                      <div className="flex items-center gap-2 text-[10px] text-stone-400 pl-3.5">
                        <span className="font-semibold text-stone-500">
                          {farm.area.toFixed(1)} ha
                        </span>
                        <span>•</span>
                        <span>{farm.perimeter.toFixed(1)} km</span>
                        <span>•</span>
                        <span className="flex items-center gap-0.5">
                          <Calendar size={9} />
                          {formattedDate}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 pl-2 shrink-0">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteFarm(farm.id);
                        }}
                        title="Excluir Fazenda"
                        className="p-1.5 rounded-lg text-stone-400 hover:bg-rose-50 hover:text-rose-600 transition-colors cursor-pointer"
                      >
                        <Trash2 size={12} />
                      </button>
                      <ChevronRight
                        size={13}
                        className="text-stone-300 transition-transform group-hover:translate-x-0.5"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )
        ) : sortedFarms.length === 0 ? (
          <p className="text-center py-8 text-xs text-stone-400 italic">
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
                <div
                  key={`hist-${farm.id}`}
                  className="flex flex-col gap-0.5 border-l-2 border-emerald-500/30 pl-2.5"
                >
                  <span className="text-xs font-bold text-stone-700">{farm.name}</span>
                  <div className="flex items-center justify-between text-[10px] text-stone-400 font-medium">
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
    </div>
  );
}
