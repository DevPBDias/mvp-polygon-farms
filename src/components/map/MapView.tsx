"use client";

import { useEffect, useRef, useState } from "react";

import Map from "ol/Map";
import Feature from "ol/Feature";
import Draw from "ol/interaction/Draw";
import Polygon from "ol/geom/Polygon";
import VectorSource from "ol/source/Vector";

import { createMap } from "@/lib/map/createMap";
import { createDrawLayer } from "@/lib/map/createDrawLayer";
import { createDrawInteraction } from "@/lib/map/createDrawInteraction";
import { clearFeatures } from "@/lib/map/clearFeatures";
import { MAP_CONFIG } from "@/lib/map/constants";

import { calculateArea } from "@/lib/map/calculateArea";
import { calculatePerimeter } from "@/lib/map/calculatePerimeter";

import { FarmMetrics } from "@/types/farm.types";

import { MapContainer } from "./MapContainer";
import { Toolbar } from "../toolbar/Toolbar";
import { AreaPanel } from "../toolbar/AreaPanel";
import { exportGeoJson } from "@/lib/map/exportGeoJson";
import { downloadFile } from "@/lib/map/downloadFile";
import { importGeoJson } from "@/lib/map/importGeoJson";
import { exportMapAsImage } from "@/lib/map/exportMapAsImage";
import { ExportPanel } from "../toolbar/ExportPanel";

export function MapView() {
  const containerRef = useRef<HTMLDivElement>(null);

  const mapRef = useRef<Map | null>(null);

  const drawRef = useRef<Draw | null>(null);

  const vectorSourceRef = useRef<VectorSource | null>(null);

  const lastFeatureRef = useRef<Feature | null>(null);

  const [isReady, setIsReady] = useState(false);

  const [metrics, setMetrics] = useState<FarmMetrics | null>(null);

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

    const { source, layer } = createDrawLayer();

    map.addLayer(layer);

    mapRef.current = map;
    vectorSourceRef.current = source;

    setIsReady(true);

    return () => {
      if (drawRef.current) {
        map.removeInteraction(drawRef.current);
      }

      map.setTarget(undefined);

      mapRef.current = null;
      drawRef.current = null;
      vectorSourceRef.current = null;
      lastFeatureRef.current = null;
    };
  }, []);

  function updateMetrics(polygon: Polygon) {
    const area = calculateArea(polygon);

    const perimeter = calculatePerimeter(polygon);

    setMetrics({
      areaInSquareMeters: area.squareMeters,

      areaInHectares: area.hectares,

      perimeterInMeters: perimeter.meters,

      perimeterInKilometers: perimeter.kilometers,
    });
  }

  function handleStartDrawing() {
    const map = mapRef.current;
    const source = vectorSourceRef.current;

    if (!map || !source) {
      return;
    }

    source.clear();

    setMetrics(null);

    lastFeatureRef.current = null;

    if (drawRef.current) {
      map.removeInteraction(drawRef.current);

      drawRef.current = null;
    }

    const draw = createDrawInteraction({
      source,
    });

    draw.on("drawstart", () => {
      source.clear();

      setMetrics(null);

      lastFeatureRef.current = null;
    });

    draw.on("drawend", (event) => {
      const feature = event.feature;

      const geometry = feature.getGeometry();

      if (!geometry) {
        return;
      }

      if (geometry.getType() !== "Polygon") {
        return;
      }

      const polygon = geometry as Polygon;

      lastFeatureRef.current = feature;

      updateMetrics(polygon);

      map.removeInteraction(draw);

      drawRef.current = null;
    });

    map.addInteraction(draw);

    drawRef.current = draw;
  }

  function handleClear() {
    const source = vectorSourceRef.current;

    if (!source) {
      return;
    }

    clearFeatures(source);

    setMetrics(null);

    lastFeatureRef.current = null;
  }

  function handleExportGeoJson() {
    if (!lastFeatureRef.current) {
      return;
    }

    const geoJson = exportGeoJson(lastFeatureRef.current);

    downloadFile(geoJson, "fazenda.geojson", "application/json");
  }

  function handleImportGeoJson(file: File) {
    const reader = new FileReader();

    reader.onload = () => {
      const source = vectorSourceRef.current;

      if (!source || !reader.result) {
        return;
      }

      source.clear();

      const imported = importGeoJson(reader.result as string);
      const feature = Array.isArray(imported) ? imported[0] : imported;

      if (!feature) {
        return;
      }

      source.addFeature(feature);

      lastFeatureRef.current = feature;

      const geometry = feature.getGeometry();

      if (geometry instanceof Polygon) {
        updateMetrics(geometry);
      }
    };

    reader.readAsText(file);
  }

  function handleExportImage() {
    if (!containerRef.current) {
      return;
    }

    exportMapAsImage(containerRef.current);
  }

  return (
    <section className="relative h-full w-full">
      {isReady && (
        <>
          <Toolbar onDraw={handleStartDrawing} onClear={handleClear} />
          <ExportPanel
            onExportGeoJson={handleExportGeoJson}
            onExportImage={handleExportImage}
            onImportGeoJson={handleImportGeoJson}
          />

          <AreaPanel metrics={metrics} />
        </>
      )}

      <MapContainer mapRef={containerRef} />
    </section>
  );
}