import Map from "ol/Map";

export interface MapViewProps {
  onMapReady?: (map: Map) => void;
}
