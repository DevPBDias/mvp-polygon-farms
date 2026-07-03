import TileLayer from "ol/layer/Tile";
import TileWMS from "ol/source/TileWMS";
import {
  WmsLayerConfig,
  WMS_BASE_URL,
  WMS_DEFAULT_PARAMS,
} from "./wmsLayersConfig";

/**
 * Fábrica pura que cria um TileLayer WMS do OpenLayers a partir de um WmsLayerConfig.
 *
 * A camada é criada com `visible: false` para ser ativada explicitamente pelo hook.
 * Erros de carregamento de tiles são capturados no console sem quebrar a aplicação.
 */
export function createWmsLayer(config: WmsLayerConfig): TileLayer {
  const source = new TileWMS({
    url: config.url ?? WMS_BASE_URL,
    params: {
      ...WMS_DEFAULT_PARAMS,
      LAYERS: config.layer,
    },
    serverType: "geoserver",
    crossOrigin: "anonymous",
  });

  // Tratamento de erro isolado por camada — não afeta as demais
  source.on("tileloaderror", () => {
    console.warn(
      `[WMS] Falha ao carregar tiles da camada "${config.name}" (${config.layer}). ` +
        "Verifique a disponibilidade do GeoServer."
    );
  });

  const layer = new TileLayer({
    source,
    visible: false,
    zIndex: config.zIndex ?? 2,
    opacity: config.opacity ?? 1,
  });

  // Tag de identidade para lookup futuro (ex.: controle de opacidade, ordenação)
  layer.set("wmsLayerId", config.id);

  return layer;
}
