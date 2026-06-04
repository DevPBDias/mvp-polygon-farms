import GeoJSON from "ol/format/GeoJSON";

export function importGeoJson(content: string) {
  const format = new GeoJSON();

  return format.readFeature(content, {
    dataProjection: "EPSG:4326",

    featureProjection: "EPSG:3857",
  });
}
