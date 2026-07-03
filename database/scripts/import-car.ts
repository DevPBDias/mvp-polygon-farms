import * as fs from "fs";
import * as path from "path";
import { supabase, GeometryValidationService } from "./validate";

async function importCAR() {
  const startTime = Date.now();
  const filePath = path.join(__dirname, "../imports/car/car.geojson");

  console.log(`[ETL - CAR] Iniciando leitura do arquivo: ${filePath}`);

  if (!fs.existsSync(filePath)) {
    console.error(`[ETL - CAR] Arquivo não encontrado: ${filePath}. Adicione o arquivo para iniciar a importação.`);
    return;
  }

  const fileContent = fs.readFileSync(filePath, "utf8");
  const geojson = JSON.parse(fileContent);

  if (geojson.type !== "FeatureCollection" || !Array.isArray(geojson.features)) {
    console.error("[ETL - CAR] Formato de arquivo GeoJSON inválido.");
    return;
  }

  const features = geojson.features;
  console.log(`[ETL - CAR] Encontradas ${features.length} feições para processamento.`);

  let totalRegistros = 0;
  let totalErros = 0;
  const batchSize = 100;
  const stagingData: any[] = [];

  // Limpa tabela temporária
  await supabase.from("car_imoveis_import").delete().neq("id", "00000000-0000-0000-0000-000000000000");

  for (const feature of features) {
    const val = GeometryValidationService.validateFeature(feature, ["cod_imovel"]);
    if (!val.isValid) {
      console.warn(`[ETL - CAR] Feição inválida descartada:`, val.errors);
      totalErros++;
      continue;
    }

    // Prepara para inserir na tabela de staging
    stagingData.push({
      cod_imovel: feature.properties.cod_imovel,
      area_ha: feature.properties.area_ha || null,
      proprietario: feature.properties.proprietario || null,
      // Converte a geometria para WKT ou GeoJSON para envio
      geom: feature.geometry
    });

    totalRegistros++;
  }

  // Inserção em lotes (batch) na tabela temporária
  for (let i = 0; i < stagingData.length; i += batchSize) {
    const batch = stagingData.slice(i, i + batchSize);
    const { error } = await supabase.from("car_imoveis_import").insert(batch);
    if (error) {
      console.error(`[ETL - CAR] Erro ao inserir lote de staging:`, error.message);
      totalErros += batch.length;
    }
  }

  console.log(`[ETL - CAR] Importados ${totalRegistros} registros na staging.`);

  // 1. Corrige geometrias inválidas na staging utilizando a RPC ou queries no banco
  // 2. Transfere da staging para a oficial convertendo para EPSG:3857
  console.log(`[ETL - CAR] Promovendo registros para tabela oficial e aplicando ST_MakeValid/ST_Transform...`);
  
  // Executa RPC personalizada de promoção
  const { error: promoError } = await supabase.rpc("promote_car_data");
  
  if (promoError) {
    console.error(`[ETL - CAR] Falha ao promover registros para produção:`, promoError.message);
    return;
  }

  const duration = Math.round((Date.now() - startTime) / 1000);
  
  // Registra no histórico
  await supabase.from("import_history").insert({
    origem: "CAR",
    arquivo: "car.geojson",
    quantidade_registros: totalRegistros,
    quantidade_erros: totalErros,
    duracao_segundos: duration,
    observacoes: "Importação concluída e geometrias promovidas para EPSG:3857."
  });

  console.log(`[ETL - CAR] Concluído em ${duration} segundos. Registros importados: ${totalRegistros}. Erros: ${totalErros}.`);
}

importCAR().catch(err => {
  console.error("[ETL - CAR] Erro crítico:", err);
});
