import { useState, useEffect } from "react";
import Map from "ol/Map";
import TileLayer from "ol/layer/Tile";
import { createSatelliteLayer } from "@/lib/map/createSatelliteLayer";
import { MapLayerType } from "@/components/toolbar/LayerSwitcher";

export function useLayerSwitcher(map: Map | null) {
  const [currentLayer, setCurrentLayer] = useState<MapLayerType>("osm");

  useEffect(() => {
    if (!map) return;

    // Busca a camada base existente (normalmente a primeira camada)
    const layers = map.getLayers().getArray();
    const baseLayer = layers[0] as TileLayer<any>;

    if (!baseLayer) return;

    let satelliteLayer = map.get("satelliteLayer") as TileLayer<any>;

    if (currentLayer === "satellite") {
      if (!satelliteLayer) {
        satelliteLayer = createSatelliteLayer();
        map.set("satelliteLayer", satelliteLayer);
      }
      baseLayer.setVisible(false);
      map.addLayer(satelliteLayer);
      satelliteLayer.setVisible(true);
    } else {
      if (satelliteLayer) {
        satelliteLayer.setVisible(false);
        map.removeLayer(satelliteLayer);
      }
      baseLayer.setVisible(true);
    }
  }, [map, currentLayer]);

  return {
    currentLayer,
    setCurrentLayer,
  };
}
