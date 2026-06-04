import { useState, useEffect } from "react";
import { Farm } from "@/types/farm.types";
import * as storage from "@/lib/storage/farmStorage";

export function useFarmStorage() {
  const [farms, setFarms] = useState<Farm[]>([]);

  const loadFarms = () => {
    setFarms(storage.getFarms());
  };

  useEffect(() => {
    loadFarms();
  }, []);

  const saveFarm = (name: string, area: number, perimeter: number, geojson: string, coordinates: [number, number][]) => {
    const saved = storage.saveFarm({
      name,
      area,
      perimeter,
      geojson,
      coordinates,
    });
    loadFarms();
    return saved;
  };

  const deleteFarm = (id: string) => {
    storage.deleteFarm(id);
    loadFarms();
  };

  return {
    farms,
    saveFarm,
    deleteFarm,
    reloadFarms: loadFarms,
  };
}
