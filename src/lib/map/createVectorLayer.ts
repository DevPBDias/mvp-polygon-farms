import VectorLayer from "ol/layer/Vector";
import VectorSource from "ol/source/Vector";
import { Style, Stroke, Fill } from "ol/style";
import { AppLayerConfig } from "@/types/layers.types";

/**
 * Retorna uma cor semi-transparente para o preenchimento dos polígonos
 */
function getFillColor(styleColor?: string): string {
  if (!styleColor) return "rgba(0, 0, 0, 0.05)";
  
  // Se for rgba, altera a opacidade para 0.1
  if (styleColor.startsWith("rgba")) {
    return styleColor.replace(/[^,]+(?=\))/, " 0.1");
  }
  
  // Se for hex, assume a mesma cor com transparência padrão
  return "rgba(0, 0, 0, 0.05)";
}

/**
 * Fábrica pura que cria um VectorLayer do OpenLayers a partir de um AppLayerConfig.
 */
export function createVectorLayer(config: AppLayerConfig): VectorLayer {
  const source = new VectorSource();

  const layer = new VectorLayer({
    source,
    visible: false,
    zIndex: config.zIndex ?? 5,
    opacity: config.opacity ?? 1,
    style: new Style({
      stroke: new Stroke({
        color: config.styleColor || "rgba(0, 0, 0, 0.7)",
        width: 1.5,
      }),
      fill: new Fill({
        color: getFillColor(config.styleColor),
      }),
    }),
  });

  // Tag de identidade para identificação no ciclo de vida
  layer.set("appLayerId", config.id);

  return layer;
}
