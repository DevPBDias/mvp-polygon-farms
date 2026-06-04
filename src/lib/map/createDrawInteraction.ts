import Draw from "ol/interaction/Draw";
import VectorSource from "ol/source/Vector";

interface CreateDrawInteractionParams {
  source: VectorSource;
}

export function createDrawInteraction({ source }: CreateDrawInteractionParams) {
  return new Draw({
    source,
    type: "Polygon",
  });
}
