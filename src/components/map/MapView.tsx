"use client";

import { useEffect, useRef } from "react";
import Map from "ol/Map";

import { MAP_CONFIG } from "@/lib/map/constants";
import { MapContainer } from "./MapContainer";
import { MapViewProps } from "@/types/map.types";
import { createMap } from "@/lib/map/createMap";

export function MapView({ onMapReady }: MapViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const mapRef = useRef<Map | null>(null);

  useEffect(() => {
    if (!containerRef.current) {
      return;
    }

    if (mapRef.current) {
      return;
    }

    const map = createMap({
      target: containerRef.current,
      center: MAP_CONFIG.center,
      zoom: MAP_CONFIG.zoom,
    });

    mapRef.current = map;

    onMapReady?.(map);

    return () => {
      map.setTarget(undefined);
      mapRef.current = null;
    };
  }, [onMapReady]);

  return (
    <section className="h-full w-full">
      <MapContainer mapRef={containerRef} />
    </section>
  );
}
