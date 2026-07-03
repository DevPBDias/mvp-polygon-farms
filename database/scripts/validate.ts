import { createClient } from "@supabase/supabase-js";

import * as fs from "fs";
import * as path from "path";

// Carrega variáveis do .env.local de forma nativa e segura
try {
  const envPath = path.join(process.cwd(), ".env.local");
  if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, "utf8");
    envContent.split("\n").forEach((line) => {
      const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
      if (match) {
        const key = match[1];
        let val = (match[2] || "").trim();
        if (val.startsWith('"') && val.endsWith('"')) {
          val = val.substring(1, val.length - 1);
        }
        process.env[key] = val;
      }
    });
  }
} catch (e) {
  console.warn("Aviso: Falha ao carregar .env.local nativamente:", e);
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export const supabase = createClient(supabaseUrl, supabaseKey);

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

/**
 * Validador de geometrias e atributos básicos antes da ingestão
 */
export class GeometryValidationService {
  /**
   * Valida se a geometria e os atributos cumprem os critérios mínimos locais
   */
  static validateFeature(feature: any, requiredFields: string[]): ValidationResult {
    const errors: string[] = [];

    // 1. Valida existência de geometria
    if (!feature || !feature.geometry) {
      errors.push("Feição não contém geometria.");
      return { isValid: false, errors };
    }

    // 2. Valida tipo de geometria suportada
    const type = feature.geometry.type;
    if (type !== "Polygon" && type !== "MultiPolygon") {
      errors.push(`Tipo de geometria não suportado: ${type}. Apenas Polygon ou MultiPolygon são permitidos.`);
    }

    // 3. Valida coordenadas
    if (!feature.geometry.coordinates || feature.geometry.coordinates.length === 0) {
      errors.push("Geometria não contém coordenadas válidas.");
    }

    // 4. Valida atributos obrigatórios
    if (feature.properties) {
      for (const field of requiredFields) {
        if (feature.properties[field] === undefined || feature.properties[field] === null || feature.properties[field] === "") {
          errors.push(`Campo obrigatório ausente nos atributos: ${field}`);
        }
      }
    } else {
      errors.push("Atributos (properties) ausentes.");
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  /**
   * Executa validações espaciais mais avançadas diretamente no PostGIS (tabela de importação)
   */
  static async validateStagingTable(tableName: string): Promise<{ total: number; invalid: number }> {
    // Verifica geometrias inválidas
    const { data: invalidData, error: invalidErr } = await supabase
      .from(tableName)
      .select("id")
      .filter("geom", "not", "is_valid"); // dependendo de como as funções estão mapeadas, faremos via query direta

    if (invalidErr) {
      console.error(`Erro ao validar tabela temporária ${tableName}:`, invalidErr.message);
      return { total: 0, invalid: 0 };
    }

    return {
      total: 0, // Implementação simplificada
      invalid: invalidData?.length || 0
    };
  }

  /**
   * Normaliza chaves de atributos para letras minúsculas (evita problemas com Shapefiles)
   */
  static normalizeProperties(properties: any): any {
    if (!properties) return {};
    const normalized: any = {};
    for (const key of Object.keys(properties)) {
      normalized[key.toLowerCase()] = properties[key];
    }
    return normalized;
  }
}

