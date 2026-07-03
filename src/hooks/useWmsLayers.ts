import { useEffect, useRef, useState, useCallback } from "react";
import OlMap from "ol/Map";
import TileLayer from "ol/layer/Tile";
import { WMS_LAYERS_CONFIG } from "@/lib/map/wmsLayersConfig";
import { createWmsLayer } from "@/lib/map/createWmsLayer";

/**
 * Mapa interno: id da camada → instância TileLayer OL.
 * Tipagem auxiliar para maior clareza.
 */
type WmsLayerMap = globalThis.Map<string, TileLayer>;

/**
 * Hook que gerencia o ciclo de vida das camadas WMS no mapa OpenLayers.
 *
 * Responsabilidades:
 * - Criar cada TileLayer WMS **uma única vez** (via useRef) ao receber o mapa
 * - Adicionar todas as camadas ao mapa na inicialização (invisíveis)
 * - Expor `toggleLayer` para ligar/desligar individualmente
 * - Expor `activeLayers` (Set de ids) para a UI refletir o estado atual
 * - Garantir limpeza ao desmontar
 *
 * Performance: nenhuma camada é recriada em renders subsequentes.
 */
export function useWmsLayers(map: OlMap | null) {
  // Referência estável das instâncias OL — nunca recriadas
  const layerMapRef = useRef<WmsLayerMap>(new globalThis.Map());
  const initializedRef = useRef(false);

  // Estado reativo para a UI — apenas os ids ativos
  const [activeLayers, setActiveLayers] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (!map || initializedRef.current) return;

    // Criar e adicionar todas as camadas ao mapa uma única vez
    WMS_LAYERS_CONFIG.forEach((config) => {
      try {
        const layer = createWmsLayer(config);
        map.addLayer(layer);
        layerMapRef.current.set(config.id, layer);
      } catch (error) {
        console.error(
          `[WMS] Não foi possível inicializar a camada "${config.name}":`,
          error
        );
      }
    });

    initializedRef.current = true;

    // Limpeza: remover as camadas do mapa ao desmontar o componente
    return () => {
      layerMapRef.current.forEach((layer) => {
        try {
          map.removeLayer(layer);
        } catch {
          // Silencioso — mapa pode já ter sido destruído
        }
      });
      layerMapRef.current.clear();
      initializedRef.current = false;
    };
  }, [map]);

  /**
   * Ativa ou desativa uma camada WMS pelo seu id.
   * Cada camada opera de forma totalmente independente.
   */
  const toggleLayer = useCallback((id: string) => {
    const layer = layerMapRef.current.get(id);

    if (!layer) {
      console.warn(`[WMS] Camada com id "${id}" não encontrada.`);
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
    /** Set com os ids das camadas atualmente visíveis */
    activeLayers,
    /** Alterna a visibilidade de uma camada pelo seu id */
    toggleLayer,
  };
}
