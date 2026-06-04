import { useRef } from "react";
import { Download, Image, Upload } from "lucide-react";

interface ExportPanelProps {
  onExportGeoJson: () => void;
  onExportImage: () => void;
  onImportGeoJson: (file: File) => void;
}

export function ExportPanel({
  onExportGeoJson,
  onExportImage,
  onImportGeoJson,
}: ExportPanelProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onImportGeoJson(file);
      e.target.value = ""; // Reset
    }
  };

  return (
    <div className="absolute bottom-4 right-4 z-10 flex gap-1.5 rounded-2xl border border-white/20 bg-white/70 p-1.5 shadow-[0_8px_32px_rgba(0,0,0,0.12)] backdrop-blur-md">
      <input
        type="file"
        ref={fileInputRef}
        accept=".geojson,.json"
        onChange={handleFileChange}
        className="hidden"
      />

      <button
        onClick={onExportGeoJson}
        title="Exportar GeoJSON"
        className="group flex h-10 w-10 items-center justify-center rounded-xl bg-white/60 text-stone-600 shadow-[0_2px_8px_rgba(0,0,0,0.06)] transition-all duration-300 ease-in-out hover:scale-[1.05] hover:bg-white hover:text-stone-900 active:scale-[0.95] cursor-pointer"
      >
        <Download
          size={16}
          className="transition-transform duration-300 group-hover:translate-y-0.5"
        />
      </button>

      <button
        onClick={onExportImage}
        title="Exportar Imagem PNG"
        className="group flex h-10 w-10 items-center justify-center rounded-xl bg-white/60 text-stone-600 shadow-[0_2px_8px_rgba(0,0,0,0.06)] transition-all duration-300 ease-in-out hover:scale-[1.05] hover:bg-white hover:text-stone-900 active:scale-[0.95] cursor-pointer"
      >
        <Image
          size={16}
          className="transition-transform duration-300 group-hover:scale-110"
        />
      </button>

      <button
        onClick={() => fileInputRef.current?.click()}
        title="Importar GeoJSON"
        className="group flex h-10 w-10 items-center justify-center rounded-xl bg-white/60 text-stone-600 shadow-[0_2px_8px_rgba(0,0,0,0.06)] transition-all duration-300 ease-in-out hover:scale-[1.05] hover:bg-white hover:text-stone-900 active:scale-[0.95] cursor-pointer"
      >
        <Upload
          size={16}
          className="transition-transform duration-300 group-hover:-translate-y-0.5"
        />
      </button>
    </div>
  );
}
