import { FarmMetrics } from "@/types/farm.types";

interface AreaPanelProps {
  metrics: FarmMetrics | null;
}

export function AreaPanel({ metrics }: AreaPanelProps) {
  if (!metrics) {
    return null;
  }

  return (
    <div className="absolute right-4 top-4 z-10 w-64 rounded-2xl bg-white p-4 shadow-lg">
      <h2 className="mb-3 border-b border-gray-200 pb-3 font-bold text-black">
        Fazenda
      </h2>

      <div className="flex w-full flex-col gap-2">
        <strong className="text-sm font-bold text-blue-500">Área</strong>
        <p className="text-sm text-black">
          {metrics.areaInHectares.toFixed(2)} ha
        </p>
      </div>

      <div className="flex w-full flex-col gap-2">
        <strong className="text-sm font-bold  text-blue-500">Perímetro</strong>

        <p className="text-sm text-black">
          {metrics.perimeterInKilometers.toFixed(2)} km
        </p>
      </div>
    </div>
  );
}
