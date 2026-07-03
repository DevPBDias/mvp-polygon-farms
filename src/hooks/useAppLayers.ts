import { useEffect, useRef, useState, useCallback } from "react";
import OlMap from "ol/Map";
import TileLayer from "ol/layer/Tile";
import VectorLayer from "ol/layer/Vector";
import GeoJSON from "ol/format/GeoJSON";
import { APP_LAYERS_CONFIG } from "@/lib/map/layersConfig";
import { createWmsLayer } from "@/lib/map/createWmsLayer";
import { createVectorLayer } from "@/lib/map/createVectorLayer";
import { supabase } from "@/lib/supabase/supabaseClient";

type LayerMap = globalThis.Map<string, TileLayer | VectorLayer>;

/**
 * Hook unificado que gerencia camadas WMS e PostGIS no OpenLayers.
 */
export function useAppLayers(map: OlMap | null) {
  const layerMapRef = useRef<LayerMap>(new globalThis.Map());
  const initializedRef = useRef(false);
  const [activeLayers, setActiveLayers] = useState<Set<string>>(new Set());

  // Inicializa todas as camadas (WMS e PostGIS) uma única vez
  useEffect(() => {
    if (!map || initializedRef.current) return;

    APP_LAYERS_CONFIG.forEach((config) => {
      try {
        let layer;
        if (config.source === "wms") {
          layer = createWmsLayer(config);
        } else {
          layer = createVectorLayer(config);
        }
        map.addLayer(layer);
        layerMapRef.current.set(config.id, layer);
      } catch (error) {
        console.error(`[AppLayers] Erro ao carregar camada "${config.name}":`, error);
      }
    });

    initializedRef.current = true;

    return () => {
      layerMapRef.current.forEach((layer) => {
        try {
          map.removeLayer(layer);
        } catch {
          // Silencioso se o mapa já foi destruído
        }
      });
      layerMapRef.current.clear();
      initializedRef.current = false;
    };
  }, [map]);

  // Função para buscar dados PostGIS baseados na extensão visível (viewport)
  const fetchVectorData = useCallback(async () => {
    if (!map) return;

    // Só busca dados PostGIS a partir de zoom 10 (evita queries com milhares de resultados)
    const zoom = map.getView().getZoom() ?? 0;
    if (zoom < 10) return;

    // Obtém extensão visível
    const extent = map.getView().calculateExtent(map.getSize());
    const xmin = extent[0];
    const ymin = extent[1];
    const xmax = extent[2];
    const ymax = extent[3];

    // Busca apenas para as camadas do PostGIS que estão ativas no momento
    for (const config of APP_LAYERS_CONFIG) {
      if (config.source !== "postgis") continue;

      const layer = layerMapRef.current.get(config.id) as VectorLayer;
      if (!layer || !layer.getVisible()) continue;

      try {
        const { data, error } = await supabase.rpc("get_features_in_extent", {
          table_name: config.tableName,
          xmin,
          ymin,
          xmax,
          ymax,
        });

        if (error) {
          console.error(
            `[AppLayers] Erro PostGIS na tabela ${config.tableName}:`,
            error.message
          );
          continue;
        }

        const source = layer.getSource();
        if (source) {
          source.clear();

          if (data && data.length > 0) {
            const geojsonFormat = new GeoJSON();
            const features = data.map((row: any) => {
              const geom = JSON.parse(row.geojson);
              const featureGeoJson = {
                type: "Feature",
                id: row.id,
                geometry: geom,
                properties: row.properties,
              };
              return geojsonFormat.readFeature(featureGeoJson);
            });
            source.addFeatures(features);
          }
        }
      } catch (err) {
        console.error(`[AppLayers] Erro ao processar feições para ${config.id}:`, err);
      }
    }
  }, [map]);

  // Escuta os movimentos de pan e zoom do mapa para sincronizar os vetores PostGIS
  useEffect(() => {
    if (!map) return;

    const handleMoveEnd = () => {
      fetchVectorData();
    };

    map.on("moveend", handleMoveEnd);

    // Se houver camadas já ativas no carregamento inicial, faz o fetch
    if (activeLayers.size > 0) {
      fetchVectorData();
    }

    return () => {
      map.un("moveend", handleMoveEnd);
    };
  }, [map, activeLayers, fetchVectorData]);

  /**
   * Liga ou desliga uma camada pelo ID (WMS ou PostGIS).
   */
  const toggleLayer = useCallback((id: string) => {
    const layer = layerMapRef.current.get(id);
    if (!layer) {
      console.warn(`[AppLayers] Camada com id "${id}" não encontrada.`);
      return;
    }

    const isCurrentlyVisible = layer.getVisible();
    layer.setVisible(!isCurrentlyVisible);

    setActiveLayers((prev) => {
      const next = new Set(prev);
      if (isCurrentlyVisible) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  return {
    activeLayers,
    toggleLayer,
  };
}
export { useAppLayers as useWmsLayers };
