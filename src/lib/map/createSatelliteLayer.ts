import XYZ from "ol/source/XYZ";
import TileLayer from "ol/layer/Tile";

export function createSatelliteLayer() {
  return new TileLayer({
    source: new XYZ({
      url: "https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    }),
  });
}
