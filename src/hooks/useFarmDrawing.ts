import { useState, useRef, useEffect } from "react";
import Map from "ol/Map";
import VectorSource from "ol/source/Vector";
import Feature from "ol/Feature";
import Draw from "ol/interaction/Draw";
import Modify from "ol/interaction/Modify";
import Polygon from "ol/geom/Polygon";
import { createDrawInteraction } from "@/lib/map/createDrawInteraction";
import { createModifyInteraction } from "@/lib/map/createModifyInteraction";
import { calculateArea } from "@/lib/map/calculateArea";
import { calculatePerimeter } from "@/lib/map/calculatePerimeter";
import { getPolygonCoordinates } from "@/lib/map/getPolygonCoordinates";
import { clearFeatures } from "@/lib/map/clearFeatures";
import { FarmMetrics } from "@/types/farm.types";

interface UseFarmDrawingProps {
  map: Map | null;
  vectorSource: VectorSource | null;
}

export function useFarmDrawing({ map, vectorSource }: UseFarmDrawingProps) {
  const [metrics, setMetrics] = useState<FarmMetrics | null>(null);
  const [coordinates, setCoordinates] = useState<[number, number][]>([]);
  const lastFeatureRef = useRef<Feature | null>(null);
  const drawInteractionRef = useRef<Draw | null>(null);
  const modifyInteractionRef = useRef<Modify | null>(null);

  // Função para recalcular métricas baseadas no polígono
  const updateMetricsFromPolygon = (polygon: Polygon) => {
    const area = calculateArea(polygon);
    const perimeter = calculatePerimeter(polygon);
    const coords = getPolygonCoordinates(polygon);

    setMetrics({
      areaInSquareMeters: area.squareMeters,
      areaInHectares: area.hectares,
      perimeterInMeters: perimeter.meters,
      perimeterInKilometers: perimeter.kilometers,
    });
    setCoordinates(coords);
  };

  // Remove qualquer Modify interaction ativa
  const removeModifyInteraction = () => {
    if (map && modifyInteractionRef.current) {
      map.removeInteraction(modifyInteractionRef.current);
      modifyInteractionRef.current = null;
    }
  };

  // Adiciona ou recria a Modify interaction
  const setupModifyInteraction = () => {
    if (!map || !vectorSource) return;
    removeModifyInteraction();

    const modify = createModifyInteraction({ source: vectorSource });
    
    // Escuta eventos de modificação para atualizar métricas em tempo real
    modify.on("modifyend", () => {
      if (lastFeatureRef.current) {
        const geom = lastFeatureRef.current.getGeometry();
        if (geom instanceof Polygon) {
          updateMetricsFromPolygon(geom);
        }
      }
    });

    map.addInteraction(modify);
    modifyInteractionRef.current = modify;
  };

  // Limpa o desenho e as interações
  const clearDrawing = () => {
    if (!vectorSource) return;
    
    removeModifyInteraction();
    if (map && drawInteractionRef.current) {
      map.removeInteraction(drawInteractionRef.current);
      drawInteractionRef.current = null;
    }

    clearFeatures(vectorSource);
    setMetrics(null);
    setCoordinates([]);
    lastFeatureRef.current = null;
  };

  // Inicia o fluxo de desenho
  const startDrawing = () => {
    if (!map || !vectorSource) return;

    clearDrawing();

    const draw = createDrawInteraction({ source: vectorSource });

    draw.on("drawstart", () => {
      clearFeatures(vectorSource);
      setMetrics(null);
      setCoordinates([]);
      lastFeatureRef.current = null;
      removeModifyInteraction();
    });

    draw.on("drawend", (event) => {
      const feature = event.feature;
      const geometry = feature.getGeometry();

      if (geometry instanceof Polygon) {
        lastFeatureRef.current = feature;
        updateMetricsFromPolygon(geometry);
        setupModifyInteraction();
      }

      map.removeInteraction(draw);
      drawInteractionRef.current = null;
    });

    map.addInteraction(draw);
    drawInteractionRef.current = draw;
  };

  // Carrega uma feição (ex: importada do GeoJSON ou selecionada da lista)
  const loadFeature = (feature: Feature) => {
    if (!vectorSource) return;
    clearDrawing();

    vectorSource.addFeature(feature);
    lastFeatureRef.current = feature;

    const geometry = feature.getGeometry();
    if (geometry instanceof Polygon) {
      updateMetricsFromPolygon(geometry);
      setupModifyInteraction();
      
      // Centraliza o mapa no polígono carregado
      if (map) {
        map.getView().fit(geometry.getExtent(), {
          padding: [50, 50, 50, 50],
          duration: 1000,
        });
      }
    }
  };

  // Limpeza ao desmontar
  useEffect(() => {
    return () => {
      if (map) {
        if (drawInteractionRef.current) map.removeInteraction(drawInteractionRef.current);
        if (modifyInteractionRef.current) map.removeInteraction(modifyInteractionRef.current);
      }
    };
  }, [map]);

  return {
    metrics,
    coordinates,
    lastFeature: lastFeatureRef.current,
    startDrawing,
    clearDrawing,
    loadFeature,
  };
}
