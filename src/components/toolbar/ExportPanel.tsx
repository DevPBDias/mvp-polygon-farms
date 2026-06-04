import { useRef } from "react";
import { Download, Image, Upload, FileJson } from "lucide-react";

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
      e.target.value = ""; // Reset to allow importing same file
    }
  };

  return (
    <div className="absolute bottom-4 right-4 z-10 w-64 overflow-hidden rounded-2xl border border-white/20 bg-white/70 p-3 shadow-[0_8px_32px_rgba(0,0,0,0.12)] backdrop-blur-md">
      <input
        type="file"
        ref={fileInputRef}
        accept=".geojson,.json"
        onChange={handleFileChange}
        className="hidden"
      />

      <div className="mb-2.5 px-1 border-b border-black/5 pb-2 flex items-center gap-2">
        <FileJson size={14} className="text-stone-500" />
        <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-500">
          Dados & Arquivos
        </h3>
      </div>

      <div className="flex flex-col gap-1.5">
        <button
          onClick={onExportGeoJson}
          className="group flex items-center gap-2.5 w-full rounded-xl bg-white/50 px-3 py-2 text-sm font-medium text-stone-700 transition-all duration-200 hover:bg-white hover:text-stone-900 hover:shadow-sm active:scale-[0.98] cursor-pointer"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-stone-200/50 text-stone-600 transition-colors group-hover:bg-emerald-50 group-hover:text-emerald-600">
            <Download size={13} className="transition-transform group-hover:translate-y-0.5" />
          </span>
          Exportar GeoJSON
        </button>

        <button
          onClick={onExportImage}
          className="group flex items-center gap-2.5 w-full rounded-xl bg-white/50 px-3 py-2 text-sm font-medium text-stone-700 transition-all duration-200 hover:bg-white hover:text-stone-900 hover:shadow-sm active:scale-[0.98] cursor-pointer"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-stone-200/50 text-stone-600 transition-colors group-hover:bg-sky-50 group-hover:text-sky-600">
            <Image size={13} className="transition-transform group-hover:scale-110" />
          </span>
          Exportar Imagem PNG
        </button>

        <button
          onClick={() => fileInputRef.current?.click()}
          className="group flex items-center gap-2.5 w-full rounded-xl bg-white/50 px-3 py-2 text-sm font-medium text-stone-700 transition-all duration-200 hover:bg-white hover:text-stone-900 hover:shadow-sm active:scale-[0.98] cursor-pointer"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-stone-200/50 text-stone-600 transition-colors group-hover:bg-amber-50 group-hover:text-amber-600">
            <Upload size={13} className="transition-transform group-hover:-translate-y-0.5" />
          </span>
          Importar GeoJSON
        </button>
      </div>
    </div>
  );
}
