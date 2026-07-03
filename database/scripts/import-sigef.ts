import * as fs from "fs";
import * as path from "path";
import { supabase, GeometryValidationService } from "./validate";

async function importSIGEF() {
  const startTime = Date.now();
  const filePath = path.join(__dirname, "../imports/sigef/sigef.geojson");

  console.log(`[ETL - SIGEF] Iniciando leitura do arquivo: ${filePath}`);

  if (!fs.existsSync(filePath)) {
    console.error(`[ETL - SIGEF] Arquivo não encontrado: ${filePath}. Adicione o arquivo para iniciar a importação.`);
    return;
  }

  const fileContent = fs.readFileSync(filePath, "utf8");
  const geojson = JSON.parse(fileContent);

  if (geojson.type !== "FeatureCollection" || !Array.isArray(geojson.features)) {
    console.error("[ETL - SIGEF] Formato de arquivo GeoJSON inválido.");
    return;
  }

  const features = geojson.features;
  console.log(`[ETL - SIGEF] Encontradas ${features.length} feições para processamento.`);

  let totalRegistros = 0;
  let totalErros = 0;
  const batchSize = 100;
  const stagingData: any[] = [];

  // Limpa tabela temporária
  await supabase.from("sigef_imoveis_import").delete().neq("id", "00000000-0000-0000-0000-000000000000");

  for (const feature of features) {
    const val = GeometryValidationService.validateFeature(feature, ["cod_parcela"]);
    if (!val.isValid) {
      console.warn(`[ETL - SIGEF] Feição inválida descartada:`, val.errors);
      totalErros++;
      continue;
    }

    // Prepara para inserir na tabela de staging
    stagingData.push({
      cod_parcela: feature.properties.cod_parcela,
      area_ha: feature.properties.area_ha || null,
      detentor: feature.properties.detentor || null,
      geom: feature.geometry
    });

    totalRegistros++;
  }

  // Inserção em lotes (batch) na tabela temporária
  for (let i = 0; i < stagingData.length; i += batchSize) {
    const batch = stagingData.slice(i, i + batchSize);
    const { error } = await supabase.from("sigef_imoveis_import").insert(batch);
    if (error) {
      console.error(`[ETL - SIGEF] Erro ao inserir lote de staging:`, error.message);
      totalErros += batch.length;
    }
  }

  console.log(`[ETL - SIGEF] Importados ${totalRegistros} registros na staging.`);

  // Promove registros para a tabela oficial
  console.log(`[ETL - SIGEF] Promovendo registros para tabela oficial e aplicando ST_MakeValid/ST_Transform...`);
  const { error: promoError } = await supabase.rpc("promote_sigef_data");
  
  if (promoError) {
    console.error(`[ETL - SIGEF] Falha ao promover registros para produção:`, promoError.message);
    return;
  }

  const duration = Math.round((Date.now() - startTime) / 1000);
  
  // Registra no histórico
  await supabase.from("import_history").insert({
    origem: "SIGEF",
    arquivo: "sigef.geojson",
    quantidade_registros: totalRegistros,
    quantidade_erros: totalErros,
    duracao_segundos: duration,
    observacoes: "Importação concluída e geometrias promovidas para EPSG:3857."
  });

  console.log(`[ETL - SIGEF] Concluído em ${duration} segundos. Registros importados: ${totalRegistros}. Erros: ${totalErros}.`);
}

importSIGEF().catch(err => {
  console.error("[ETL - SIGEF] Erro crítico:", err);
});
