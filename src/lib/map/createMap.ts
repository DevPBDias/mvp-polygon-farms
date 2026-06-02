import Map from "ol/Map";
import View from "ol/View";
import TileLayer from "ol/layer/Tile";
import OSM from "ol/source/OSM";
import { fromLonLat } from "ol/proj";

interface CreateMapParams {
  target: HTMLDivElement;
  center: [number, number];
  zoom: number;
}

//toda logica do openlayer fica aqui

export function createMap({ target, center, zoom }: CreateMapParams) {
  return new Map({
    target,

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
