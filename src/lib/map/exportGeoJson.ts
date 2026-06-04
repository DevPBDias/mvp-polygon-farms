import Feature from "ol/Feature";
import GeoJSON from "ol/format/GeoJSON";

export function exportGeoJson(feature: Feature) {
  const geoJson = new GeoJSON();

  return geoJson.writeFeature(feature, {
    featureProjection: "EPSG:3857",

    dataProjection: "EPSG:4326",
  });
}
