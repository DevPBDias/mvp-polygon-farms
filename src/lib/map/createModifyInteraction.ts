import Modify from "ol/interaction/Modify";
import VectorSource from "ol/source/Vector";

interface CreateModifyInteractionProps {
  source: VectorSource;
}

export function createModifyInteraction({ source }: CreateModifyInteractionProps): Modify {
  return new Modify({
    source,
  });
}
