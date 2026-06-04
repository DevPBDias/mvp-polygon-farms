"use client";

import { useState } from "react";
import { useMap } from "@/hooks/useMap";
import { useFarmDrawing } from "@/hooks/useFarmDrawing";
import { useFarmStorage } from "@/hooks/useFarmStorage";
import { useLayerSwitcher } from "@/hooks/useLayerSwitcher";

import { exportGeoJson } from "@/lib/map/exportGeoJson";
import { importGeoJson } from "@/lib/map/importGeoJson";
import { exportMapAsImage } from "@/lib/map/exportMapAsImage";
import { downloadFile } from "@/lib/map/downloadFile";

import { MapContainer } from "./MapContainer";
import { Toolbar } from "../toolbar/Toolbar";
import { AreaPanel } from "../toolbar/AreaPanel";
import { ExportPanel } from "../toolbar/ExportPanel";
import { LayerSwitcher } from "../toolbar/LayerSwitcher";
import { CoordinatesPanel } from "./CoordinatesPanel";
import { FarmForm } from "../farm/FarmForm";
import { FarmList } from "../farm/FarmList";
import { FarmHistory } from "../farm/FarmHistory";
import { Farm } from "@/types/farm.types";

export function MapView() {
  const { containerRef, map, vectorSource, isReady } = useMap();
  const { metrics, coordinates, lastFeature, startDrawing, clearDrawing, loadFeature } =
    useFarmDrawing({ map, vectorSource });
  const { farms, saveFarm, deleteFarm } = useFarmStorage();
  const { currentLayer, setCurrentLayer } = useLayerSwitcher(map);
  const [selectedFarmId, setSelectedFarmId] = useState<string>();

  const handleSaveFarm = (name: string) => {
    if (!lastFeature || !metrics) return;
    const geojsonString = exportGeoJson(lastFeature);
    saveFarm(name, metrics.areaInHectares, metrics.perimeterInKilometers, geojsonString, coordinates);
  };

  const handleSelectFarm = (farm: Farm) => {
    setSelectedFarmId(farm.id);
    const feature = importGeoJson(farm.geojson);
    const singleFeature = Array.isArray(feature) ? feature[0] : feature;
    if (singleFeature) {
      loadFeature(singleFeature);
    }
  };

  const handleDeleteFarm = (id: string) => {
    if (selectedFarmId === id) {
      clearDrawing();
      setSelectedFarmId(undefined);
    }
    deleteFarm(id);
  };

  const handleExportGeoJson = () => {
    if (!lastFeature) return;
    const geoJson = exportGeoJson(lastFeature);
    downloadFile(geoJson, "fazenda.geojson", "application/json");
  };

  const handleImportGeoJson = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== "string") return;
      const imported = importGeoJson(reader.result);
      const feature = Array.isArray(imported) ? imported[0] : imported;
      if (feature) loadFeature(feature);
    };
    reader.readAsText(file);
  };

  const handleExportImage = () => {
    if (containerRef.current) {
      exportMapAsImage(containerRef.current);
    }
  };

  return (
    <section className="relative h-full w-full flex-1">
      <MapContainer mapRef={containerRef} />

      {isReady && (
        <>
          {/* Toolbar centralizada no topo */}
          <Toolbar onDraw={startDrawing} onClear={() => { clearDrawing(); setSelectedFarmId(undefined); }} />

          {/* Painéis da Esquerda */}
          <div className="absolute left-4 top-4 z-10 flex flex-col gap-3 max-h-[calc(100vh-2rem)] overflow-y-auto pointer-events-none">
            <div className="pointer-events-auto flex flex-col gap-3">
              <FarmList
                farms={farms}
                onSelectFarm={handleSelectFarm}
                onDeleteFarm={handleDeleteFarm}
                selectedFarmId={selectedFarmId}
              />
              <FarmHistory farms={farms} />
            </div>
          </div>

          {/* Painéis da Direita */}
          <div className="absolute right-4 top-4 z-10 flex flex-col gap-3 max-h-[calc(100vh-2rem)] overflow-y-auto pointer-events-none">
            <div className="pointer-events-auto flex flex-col gap-3">
              <AreaPanel metrics={metrics} />
              {metrics && !selectedFarmId && <FarmForm onSubmit={handleSaveFarm} />}
              <CoordinatesPanel coordinates={coordinates} />
            </div>
          </div>

          {/* Alternador de Camadas (Base Inferior Esquerda) */}
          <LayerSwitcher currentLayer={currentLayer} onChangeLayer={setCurrentLayer} />

          {/* Exportação de Arquivos (Base Inferior Direita) */}
          <ExportPanel
            onExportGeoJson={handleExportGeoJson}
            onExportImage={handleExportImage}
            onImportGeoJson={handleImportGeoJson}
          />
        </>
      )}
    </section>
  );
}