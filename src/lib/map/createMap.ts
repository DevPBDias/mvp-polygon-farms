import Map from "ol/Map";
import View from "ol/View";
import TileLayer from "ol/layer/Tile";
import OSM from "ol/source/OSM";
import { fromLonLat } from "ol/proj";
import { defaults as defaultControls } from "ol/control";

interface CreateMapParams {
  target: HTMLDivElement;
  center: [number, number];
  zoom: number;
}

export function createMap({ target, center, zoom }: CreateMapParams) {
  return new Map({
    target,
    // Remove os controles padrão (zoom e atribuição) para não sobrepor os painéis da aplicação
    controls: defaultControls({
      zoom: false,
      attribution: false,
    }),
    layers: [
      new TileLayer({
        source: new OSM(),
      }),
    ],
    view: new View({
      center: fromLonLat(center),
      zoom,
    }),
  });
}
