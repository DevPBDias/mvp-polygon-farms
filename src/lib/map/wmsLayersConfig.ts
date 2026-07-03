/**
 * Configuração declarativa de todas as camadas WMS disponíveis.
 *
 * Para adicionar novas camadas, basta incluir um novo item nesta lista.
 * Toda a lógica de criação, adição e remoção do mapa é construída a partir
 * desta configuração, sem necessidade de alterações em outros arquivos.
 */

export interface WmsLayerConfig {
  /** Chave única usada internamente para identificar a camada */
  id: string;
  /** Nome legível exibido no painel de camadas */
  name: string;
  /** Nome da camada no GeoServer (workspace:layer) */
  layer: string;
  /**
   * Ordem de sobreposição no mapa.
   * Deve ser maior que 0 (base OSM) e menor que 10 (polígonos desenhados).
   * @default 2
   */
  zIndex?: number;
  /**
   * Opacidade inicial da camada (0 a 1).
   * @default 1
   */
  opacity?: number;
}

/** Endpoint WMS base do GeoPortal do Governo do Tocantins */
export const WMS_BASE_URL = "https://geoportal.to.gov.br/geoserver/ows";

/**
 * Parâmetros WMS compartilhados por todas as camadas.
 * Centralizados aqui para evitar duplicação.
 */
export const WMS_DEFAULT_PARAMS = {
  SERVICE: "WMS",
  VERSION: "1.1.0",
  FORMAT: "image/png",
  TRANSPARENT: true,
} as const;

/**
 * Lista de camadas WMS disponíveis.
 *
 * Ordem de zIndex sugerida (dentro da faixa 1–9):
 *  1 → áreas preenchidas grandes (ex.: limites estaduais)
 *  2 → limites municipais
 *  3 → sedes / pontos
 *  4-9 → demais camadas temáticas
 */
export const WMS_LAYERS_CONFIG: WmsLayerConfig[] = [
  {
    id: "municipios",
    name: "Limites Municipais",
    layer: "base_tematica_tocantins:LimiteMunicipal_AGM_TO_2022_A",
    zIndex: 2,
    opacity: 1,
  },
  {
    id: "sedes",
    name: "Sedes dos Municípios",
    layer: "base_tematica_tocantins:sedes",
    zIndex: 3,
    opacity: 1,
  },
  // Futuramente adicionar aqui:
  // { id: "rodovias",    name: "Rodovias",         layer: "...", zIndex: 4 },
  // { id: "hidrografia", name: "Hidrografia",       layer: "...", zIndex: 4 },
  // { id: "limite_to",   name: "Limite Estadual",   layer: "...", zIndex: 1 },
  // { id: "car",         name: "CAR",               layer: "...", zIndex: 5 },
  // { id: "sigef",       name: "SIGEF",             layer: "...", zIndex: 6 },
];
