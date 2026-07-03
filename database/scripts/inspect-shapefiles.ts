import * as path from "path";
import * as shapefile from "shapefile";

async function inspectShapefile(dir: string, label: string) {
  const fs = await import("fs");
  const files = fs.readdirSync(dir);
  const shpFile = files.find(f => f.toLowerCase().endsWith(".shp"));
  if (!shpFile) {
    console.log(`[${label}] Nenhum .shp encontrado em: ${dir}`);
    return;
  }
  const dbfFile = files.find(f => f.toLowerCase() === shpFile.toLowerCase().replace(/\.shp$/, ".dbf"));
  const shpPath = path.join(dir, shpFile);
  const dbfPath = dbfFile ? path.join(dir, dbfFile) : undefined;

  const source = await shapefile.open(shpPath, dbfPath);
  const first = await source.read();

  if (first.done || !first.value) {
    console.log(`[${label}] Arquivo vazio ou sem feições.`);
    return;
  }

  const props = first.value.properties || {};
  console.log(`\n[${label}] Arquivo: ${shpFile}`);
  console.log(`[${label}] Tipo de geometria: ${first.value.geometry?.type}`);
  console.log(`[${label}] Colunas disponíveis no DBF:\n`);
  for (const [key, value] of Object.entries(props)) {
    console.log(`  ${key.padEnd(20)} = ${JSON.stringify(value)}`);
  }
}

const carDir = path.join(__dirname, "../imports/car");
const sigefDir = path.join(__dirname, "../imports/sigef");

inspectShapefile(carDir, "CAR")
  .then(() => inspectShapefile(sigefDir, "SIGEF"))
  .catch(console.error);
