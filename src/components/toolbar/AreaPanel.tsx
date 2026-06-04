import { Maximize2, Route, Tractor } from "lucide-react";
import { FarmMetrics } from "@/types/farm.types";

interface AreaPanelProps {
  metrics: FarmMetrics | null;
}

export function AreaPanel({ metrics }: AreaPanelProps) {
  if (!metrics) {
    return null;
  }

  return (
    <div className="absolute right-4 top-4 z-10 w-64 overflow-hidden rounded-2xl border border-white/20 bg-white/70 shadow-[0_8px_32px_rgba(0,0,0,0.12)] backdrop-blur-md">
      {/* Header */}
      <div className="flex items-center gap-2.5 border-b border-black/5 bg-white/40 px-4 py-3">
        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-600/10">
          <Tractor size={14} className="text-emerald-700" />
        </div>
        <h2 className="text-sm font-semibold tracking-tight text-stone-800">
          Fazenda
        </h2>
      </div>

      {/* Metrics */}
      <div className="flex flex-col gap-px p-2">
        <MetricRow
          icon={<Maximize2 size={13} className="text-emerald-600" />}
          label="Área"
          value={metrics.areaInHectares.toFixed(2)}
          unit="ha"
        />
        <MetricRow
          icon={<Route size={13} className="text-sky-500" />}
          label="Perímetro"
          value={metrics.perimeterInKilometers.toFixed(2)}
          unit="km"
        />
      </div>
    </div>
  );
}

interface MetricRowProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  unit: string;
}

function MetricRow({ icon, label, value, unit }: MetricRowProps) {
  return (
    <div className="flex items-center justify-between rounded-xl px-3 py-2.5 transition-colors duration-200 hover:bg-black/[0.03]">
      <div className="flex items-center gap-2">
        <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-white/80 shadow-sm">
          {icon}
        </span>
        <span className="text-xs font-medium text-stone-500">{label}</span>
      </div>
      <div className="flex items-baseline gap-1">
        <span className="text-sm font-semibold tabular-nums text-stone-800">
          {value}
        </span>
        <span className="text-xs text-stone-400">{unit}</span>
      </div>
    </div>
  );
}
