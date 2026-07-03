import { Layers } from "lucide-react";
import { WMS_LAYERS_CONFIG } from "@/lib/map/wmsLayersConfig";

interface WmsLayersPanelProps {
  activeLayers: Set<string>;
  onToggleLayer: (id: string) => void;
}

/**
 * Painel "Camadas" com checkboxes para ligar/desligar camadas WMS individualmente.
 *
 * A lista de camadas é gerada a partir de WMS_LAYERS_CONFIG — adicionar novas
 * camadas na configuração as torna automaticamente visíveis aqui, sem alterar
 * este componente.
 */
export function WmsLayersPanel({ activeLayers, onToggleLayer }: WmsLayersPanelProps) {
  return (
    <div className="flex flex-col gap-1 p-1">
      {WMS_LAYERS_CONFIG.length === 0 ? (
        <p className="text-center py-6 text-xs text-stone-400 italic">
          Nenhuma camada disponível.
        </p>
      ) : (
        WMS_LAYERS_CONFIG.map((config) => {
          const isActive = activeLayers.has(config.id);

          return (
            <label
              key={config.id}
              htmlFor={`wms-layer-${config.id}`}
              className={`group flex items-center gap-2.5 rounded-xl px-3 py-2.5 transition-all duration-200 cursor-pointer select-none ${
                isActive
                  ? "bg-emerald-600/10 border border-emerald-500/25"
                  : "bg-white/40 border border-transparent hover:bg-white hover:shadow-sm"
              }`}
            >
              {/* Checkbox customizado */}
              <div className="relative flex items-center justify-center shrink-0">
                <input
                  id={`wms-layer-${config.id}`}
                  type="checkbox"
                  checked={isActive}
                  onChange={() => onToggleLayer(config.id)}
                  className="sr-only"
                />
                <div
                  className={`h-4 w-4 rounded flex items-center justify-center border transition-all duration-200 ${
                    isActive
                      ? "bg-emerald-600 border-emerald-600"
                      : "bg-white border-stone-300 group-hover:border-emerald-400"
                  }`}
                >
                  {isActive && (
                    <svg
                      viewBox="0 0 10 8"
                      fill="none"
                      className="h-2.5 w-2.5"
                      stroke="white"
                      strokeWidth={1.8}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M1 4l2.5 2.5L9 1" />
                    </svg>
                  )}
                </div>
              </div>

              {/* Label */}
              <span
                className={`text-xs font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-emerald-700"
                    : "text-stone-600 group-hover:text-stone-800"
                }`}
              >
                {config.name}
              </span>

              {/* Indicador de ativo */}
              {isActive && (
                <span className="ml-auto h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
              )}
            </label>
          );
        })
      )}
    </div>
  );
}

/**
 * Ícone representativo do painel de camadas WMS — usado pelas abas externas.
 * Re-exportado para evitar dependência circular se necessário.
 */
export { Layers as WmsLayersPanelIcon };
