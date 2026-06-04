import Polygon from "ol/geom/Polygon";
import { getArea } from "ol/sphere";

export function calculateArea(polygon: Polygon) {
  const area = getArea(polygon);

  return {
    squareMeters: area,

    hectares: area / 10000,
  };
}
