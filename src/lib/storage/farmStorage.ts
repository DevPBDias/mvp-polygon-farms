import { Farm } from "@/types/farm.types";

const STORAGE_KEY = "mvp_polygon_farms_list";

export function getFarms(): Farm[] {
  if (typeof window === "undefined") {
    return [];
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (error) {
    console.error("Erro ao ler fazendas do localStorage:", error);
    return [];
  }
}

export function saveFarm(farm: Omit<Farm, "id" | "createdAt">): Farm {
  const newFarm: Farm = {
    ...farm,
    id: crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 9),
    createdAt: new Date().toISOString(),
  };

  const currentFarms = getFarms();
  const updated = [newFarm, ...currentFarms];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return newFarm;
}

export function updateFarm(updatedFarm: Farm): void {
  const currentFarms = getFarms();
  const updated = currentFarms.map((farm) =>
    farm.id === updatedFarm.id ? updatedFarm : farm
  );
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}

export function deleteFarm(id: string): void {
  const currentFarms = getFarms();
  const updated = currentFarms.filter((farm) => farm.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}
