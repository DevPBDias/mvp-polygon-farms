export interface FarmMetrics {
  areaInSquareMeters: number;
  areaInHectares: number;
  perimeterInMeters: number;
  perimeterInKilometers: number;
}

export interface Farm {
  id: string;
  name: string;
  area: number;
  perimeter: number;
  geojson: string;
  coordinates: [number, number][];
  createdAt: string;
}
