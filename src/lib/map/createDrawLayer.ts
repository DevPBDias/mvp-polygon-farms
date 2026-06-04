import VectorSource from "ol/source/Vector";
import VectorLayer from "ol/layer/Vector";
import { farmPolygonStyle } from "./styles";

export function createDrawLayer() {
  const source = new VectorSource();

  const layer = new VectorLayer({
    source,
    style: farmPolygonStyle,
  });

  return {
    source,
    layer,
  };
}
