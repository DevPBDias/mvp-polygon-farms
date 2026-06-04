import { useEffect, useRef, useState } from "react";
import Map from "ol/Map";
import VectorSource from "ol/source/Vector";
import { createMap } from "@/lib/map/createMap";
import { createDrawLayer } from "@/lib/map/createDrawLayer";
import { MAP_CONFIG } from "@/lib/map/constants";

export function useMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<Map | null>(null);
  const vectorSourceRef = useRef<VectorSource | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (!containerRef.current || mapInstanceRef.current) {
      return;
    }

    const map = createMap({
      target: containerRef.current,
      center: MAP_CONFIG.center,
      zoom: MAP_CONFIG.zoom,
    });

    const { source, layer } = createDrawLayer();
    map.addLayer(layer);

    mapInstanceRef.current = map;
    vectorSourceRef.current = source;
    setIsReady(true);

    return () => {
      map.setTarget(undefined);
      mapInstanceRef.current = null;
      vectorSourceRef.current = null;
    };
  }, []);

  return {
    containerRef,
    map: mapInstanceRef.current,
    vectorSource: vectorSourceRef.current,
    isReady,
  };
}
