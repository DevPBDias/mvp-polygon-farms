"use client";

import { useState, useEffect } from "react";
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
import { useToast } from "@/components/ui/Toast";
import { ConfirmationModal } from "@/components/ui/ConfirmationModal";

interface MapViewProps {
  isFullscreen: boolean;
  setIsFullscreen: React.Dispatch<React.SetStateAction<boolean>>;
}

export function MapView({ isFullscreen, setIsFullscreen }: MapViewProps) {
  const { containerRef, map, vectorSource, isReady } = useMap();
  const {
    metrics,
    coordinates,
    lastFeature,
    startDrawing,
    clearDrawing,
    loadFeature,
  } = useFarmDrawing({ map, vectorSource });
  const { farms, saveFarm, updateFarm, deleteFarm } = useFarmStorage();
  const { currentLayer, setCurrentLayer } = useLayerSwitcher(map);
  const { toast } = useToast();
  const [selectedFarmId, setSelectedFarmId] = useState<string>();
  const [farmToDelete, setFarmToDelete] = useState<Farm | null>(null);

  // Update map size when entering/exiting fullscreen to recalculate OL canvas size
  useEffect(() => {
    if (!map) return;
    const timer = setTimeout(() => {
      map.updateSize();
    }, 300); // Allow animation transition to complete
    return () => clearTimeout(timer);
  }, [isFullscreen, map]);

  const selectedFarm = farms.find((f) => f.id === selectedFarmId);

  const handleStartDrawing = () => {
    setSelectedFarmId(undefined);
    startDrawing();
  };

  const handleSaveFarm = (name: string) => {
    if (!lastFeature || !metrics) return;
    const geojsonString = exportGeoJson(lastFeature);
    saveFarm(
      name,
      metrics.areaInHectares,
      metrics.perimeterInKilometers,
      geojsonString,
      coordinates,
    );
    toast(`Fazenda "${name}" salva com sucesso!`, "success");
  };

  const handleUpdateFarm = (name: string) => {
    if (!selectedFarmId || !metrics || !lastFeature) return;
    const geojsonString = exportGeoJson(lastFeature);
    updateFarm(
      selectedFarmId,
      name,
      metrics.areaInHectares,
      metrics.perimeterInKilometers,
      geojsonString,
      coordinates,
    );
    toast(`Alterações da fazenda "${name}" salvas!`, "success");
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
    const target = farms.find((f) => f.id === id);
    if (target) {
      setFarmToDelete(target);
    }
  };

  const confirmDelete = () => {
    if (!farmToDelete) return;
    if (selectedFarmId === farmToDelete.id) {
      clearDrawing();
      setSelectedFarmId(undefined);
    }
    deleteFarm(farmToDelete.id);
    toast(`Fazenda "${farmToDelete.name}" excluída com sucesso!`, "success");
    setFarmToDelete(null);
  };

  const handleExportGeoJson = () => {
    if (!lastFeature) {
      toast("Desenhe uma fazenda antes de exportar!", "error");
      return;
    }
    const geoJson = exportGeoJson(lastFeature);
    downloadFile(geoJson, "fazenda.geojson", "application/json");
    toast("GeoJSON exportado com sucesso!", "success");
  };

  const handleImportGeoJson = (file: File) => {
    setSelectedFarmId(undefined);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== "string") return;
      try {
        const imported = importGeoJson(reader.result);
        const feature = Array.isArray(imported) ? imported[0] : imported;
        if (feature) {
          loadFeature(feature);
          toast(`Fazenda importada do arquivo "${file.name}"!`, "success");
        } else {
          toast("Não foi possível carregar a geometria do arquivo.", "error");
        }
      } catch (err) {
        toast("Erro ao ler o arquivo GeoJSON.", "error");
      }
    };
    reader.readAsText(file);
  };

  const handleExportImage = () => {
    if (containerRef.current) {
      exportMapAsImage(containerRef.current);
      toast("Captura de imagem do mapa exportada!", "success");
    } else {
      toast("Não foi possível exportar a imagem do mapa.", "error");
    }
  };

  return (
    <div className="w-full flex-1">
      <MapContainer
        mapRef={containerRef}
        isFullscreen={isFullscreen}
        onToggleFullscreen={() => setIsFullscreen((prev) => !prev)}
      />

      {isReady && isFullscreen && (
        <>
          {/* Toolbar centralizada no topo */}
          <Toolbar
            onDraw={handleStartDrawing}
            onClear={() => {
              clearDrawing();
              setSelectedFarmId(undefined);
            }}
          />

          {/* Painéis da Esquerda */}
          <div className="fixed left-4 top-4 z-60 flex flex-col gap-3 max-h-[calc(100vh-2rem)] overflow-y-auto pointer-events-none">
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
          <div className="fixed right-4 top-1/2 -translate-y-1/2 z-[60] flex flex-col gap-3 max-h-[calc(100vh-2rem)] overflow-y-auto pointer-events-none">
            <div className="pointer-events-auto flex flex-col gap-3">
              <AreaPanel metrics={metrics} />

              {/* Form de criação de fazenda */}
              {metrics && !selectedFarmId && (
                <FarmForm onSubmit={handleSaveFarm} />
              )}

              {/* Form de edição de fazenda existente */}
              {metrics && selectedFarmId && (
                <FarmForm
                  initialName={selectedFarm?.name}
                  onSubmit={handleUpdateFarm}
                  title="Editar Fazenda"
                  buttonLabel="Salvar Alterações"
                />
              )}

              <CoordinatesPanel coordinates={coordinates} />
            </div>
          </div>

          {/* Alternador de Camadas (Base Inferior Esquerda) */}
          <LayerSwitcher
            currentLayer={currentLayer}
            onChangeLayer={setCurrentLayer}
          />

          {/* Exportação de Arquivos (Base Inferior Direita) */}
          <ExportPanel
            onExportGeoJson={handleExportGeoJson}
            onExportImage={handleExportImage}
            onImportGeoJson={handleImportGeoJson}
          />
        </>
      )}

      {/* Confirmação de Exclusão Dialog */}
      <ConfirmationModal
        isOpen={!!farmToDelete}
        title="Excluir Fazenda Permanentemente?"
        message={`Você está prestes a excluir permanentemente a fazenda "${farmToDelete?.name}" do seu histórico local. Esta ação não poderá ser desfeita e todos os dados geográficos e métricas associados serão perdidos.`}
        onConfirm={confirmDelete}
        onCancel={() => setFarmToDelete(null)}
      />
    </div>
  );
}