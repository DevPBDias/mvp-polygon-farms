import * as fs from "fs";
import * as path from "path";
import * as shapefile from "shapefile";
import { supabase, GeometryValidationService } from "./validate";

async function importCAR() {
  const startTime = Date.now();
  const dirPath = path.join(__dirname, "../imports/car");

  console.log(`[ETL - CAR] Escaneando diretório de importação: ${dirPath}`);

  if (!fs.existsSync(dirPath)) {
    console.error(`[ETL - CAR] Diretório não encontrado: ${dirPath}`);
    return;
  }

  const files = fs.readdirSync(dirPath);
  const shpFile = files.find(f => f.toLowerCase().endsWith(".shp"));
  const geojsonFile = files.find(f => f.toLowerCase().endsWith(".geojson") || f.toLowerCase().endsWith(".json"));

  let features: any[] = [];
  let formatUsed = "";
  let sourceFileName = "";

  if (shpFile) {
    const shpPath = path.join(dirPath, shpFile);
    const dbfFile = files.find(f => f.toLowerCase() === shpFile.toLowerCase().replace(/\.shp$/, ".dbf"));
    const dbfPath = dbfFile ? path.join(dirPath, dbfFile) : undefined;
    
    console.log(`[ETL - CAR] Detectado Shapefile: ${shpFile}`);
    if (dbfPath) {
      console.log(`[ETL - CAR] Detectado banco de atributos DBF: ${dbfFile}`);
    } else {
      console.warn(`[ETL - CAR] Nenhum arquivo .dbf correspondente encontrado. Atributos não serão importados.`);
    }

    formatUsed = "Shapefile";
    sourceFileName = shpFile;
    
    const geojson = await shapefile.read(shpPath, dbfPath);
    features = geojson.features || [];
  } else if (geojsonFile) {
    const geojsonPath = path.join(dirPath, geojsonFile);
    console.log(`[ETL - CAR] Detectado GeoJSON: ${geojsonFile}`);
    
    formatUsed = "GeoJSON";
    sourceFileName = geojsonFile;

    const fileContent = fs.readFileSync(geojsonPath, "utf8");
    const geojson = JSON.parse(fileContent);
    features = geojson.features || [];
  } else {
    console.error(`[ETL - CAR] Nenhum arquivo .shp ou .geojson encontrado no diretório: ${dirPath}`);
    return;
  }

  console.log(`[ETL - CAR] Encontradas ${features.length} feições para processamento.`);

  let totalRegistros = 0;
  let totalErros = 0;
  const batchSize = 100;
  const stagingData: any[] = [];

  // Limpa tabela temporária (staging)
  await supabase.from("car_imoveis_import").delete().neq("id", "00000000-0000-0000-0000-000000000000");

  for (const feature of features) {
    // Normaliza chaves de atributos para letras minúsculas
    const props = GeometryValidationService.normalizeProperties(feature.properties);
    
    // Mapeamento baseado nas colunas reais do Shapefile do CAR (SICAR/MMA)
    const codImovel = props.cod_imovel || props.cod_imov || props.num_cadast || props.id;
    const areaHa = props.num_area || props.area_ha || props.area || props.val_area || null;
    const proprietario = props.municipio || props.proprietario || props.prop || props.nome || null;

    // Atualiza feição normalizada para validação
    const normalizedFeature = {
      ...feature,
      properties: {
        cod_imovel: codImovel,
        area_ha: areaHa,
        proprietario: proprietario
      }
    };

    const val = GeometryValidationService.validateFeature(normalizedFeature, ["cod_imovel"]);
    if (!val.isValid) {
      console.warn(`[ETL - CAR] Feição inválida descartada (cod_imovel: ${codImovel}):`, val.errors);
      totalErros++;
      continue;
    }

    stagingData.push({
      cod_imovel: codImovel,
      area_ha: areaHa ? parseFloat(areaHa) : null,
      proprietario: proprietario,
      geom: feature.geometry
    });

    totalRegistros++;
  }

  // Upload em lote (batch) para staging
  console.log(`[ETL - CAR] Iniciando upload dos lotes para a tabela temporária (staging)...`);
  for (let i = 0; i < stagingData.length; i += batchSize) {
    const batch = stagingData.slice(i, i + batchSize);
    const { error } = await supabase.from("car_imoveis_import").insert(batch);
    if (error) {
      console.error(`[ETL - CAR] Erro ao inserir lote de staging (${i} a ${i + batch.length}):`, error.message);
      totalErros += batch.length;
      totalRegistros -= batch.length;
    }

    // Exibe o progresso a cada 20 lotes (2.000 registros)
    if (i > 0 && (i / batchSize) % 20 === 0) {
      console.log(`[ETL - CAR] Enviados: ${i} de ${stagingData.length} feições (${Math.round((i / stagingData.length) * 100)}%)...`);
    }
  }

  console.log(`[ETL - CAR] Inseridos com sucesso ${totalRegistros} registros na tabela temporária.`);

  if (totalRegistros > 0) {
    console.log(`[ETL - CAR] Promovendo registros para tabela oficial e aplicando ST_MakeValid/ST_Transform...`);
    const { error: promoError } = await supabase.rpc("promote_car_data");
    
    if (promoError) {
      console.error(`[ETL - CAR] Falha ao promover registros para produção:`, promoError.message);
      return;
    }
  }

  const duration = Math.round((Date.now() - startTime) / 1000);
  
  // Registra histórico
  await supabase.from("import_history").insert({
    origem: "CAR",
    arquivo: sourceFileName,
    quantidade_registros: totalRegistros,
    quantidade_erros: totalErros,
    duracao_segundos: duration,
    observacoes: `Importação de ${formatUsed} concluída e geometrias promovidas para EPSG:3857.`
  });

  console.log(`[ETL - CAR] Concluído em ${duration}s. Importados: ${totalRegistros}. Erros: ${totalErros}.`);
}

importCAR().catch(err => {
  console.error("[ETL - CAR] Erro crítico:", err);
});
