import Polygon from "ol/geom/Polygon";
import LineString from "ol/geom/LineString";
import { getLength } from "ol/sphere";

export function calculatePerimeter(polygon: Polygon) {
  const coordinates = polygon.getCoordinates()[0];

  const line = new LineString(coordinates);

  const length = getLength(line);

  return {
    meters: length,

    kilometers: length / 1000,
  };
}
