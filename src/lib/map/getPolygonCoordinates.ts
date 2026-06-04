import Polygon from "ol/geom/Polygon";
import { transform } from "ol/proj";

export function getPolygonCoordinates(polygon: Polygon): [number, number][] {
  // Retorna os anéis de coordenadas. O primeiro é o anel externo.
  const coordinates = polygon.getCoordinates();
  if (coordinates.length === 0) {
    return [];
  }

  const outerRing = coordinates[0];
  
  // Transforma cada ponto de EPSG:3857 (projeção do mapa) para EPSG:4326 (lat/long)
  return outerRing.map((coord) => {
    const transformed = transform(coord, "EPSG:3857", "EPSG:4326");
    // transformed[0] é Longitude, transformed[1] é Latitude
    return [transformed[1], transformed[0]] as [number, number];
  });
}
