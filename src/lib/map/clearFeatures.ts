import VectorSource from "ol/source/Vector";

export function clearFeatures(source: VectorSource) {
  source.clear();
}
