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

  const updateFarm = (id: string, name: string, area: number, perimeter: number, geojson: string, coordinates: [number, number][]) => {
    const existing = farms.find((f) => f.id === id);
    if (!existing) return;
    storage.updateFarm({
      ...existing,
      name,
      area,
      perimeter,
      geojson,
      coordinates,
    });
    loadFarms();
  };

  return {
    farms,
    saveFarm,
    updateFarm,
    deleteFarm,
    reloadFarms: loadFarms,
  };
}
