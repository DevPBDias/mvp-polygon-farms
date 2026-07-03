import { supabase } from "./validate";

async function rebuildIndexes() {
  console.log("[ETL - INDEXES] Solicitando reconstrução de índices espaciais ao PostGIS...");
  const { error } = await supabase.rpc("rebuild_spatial_indexes");
  if (error) {
    console.error("[ETL - INDEXES] Falha ao reconstruir índices:", error.message);
  } else {
    console.log("[ETL - INDEXES] Índices espaciais reconstruídos com sucesso!");
  }
}

rebuildIndexes();
