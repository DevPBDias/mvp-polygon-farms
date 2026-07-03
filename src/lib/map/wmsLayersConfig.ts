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
  /** URL base do WMS, caso seja diferente do padrão */
  url?: string;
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
    url: "https://geoportal.to.gov.br/geoserver/base_tematica_tocantins/wms",
    zIndex: 2,
    opacity: 1,
  },
  {
    id: "sedes",
    name: "Sedes dos Municípios",
    layer: "base_tematica_tocantins:sedes",
    url: "https://geoportal.to.gov.br/geoserver/base_tematica_tocantins/wms",
    zIndex: 3,
    opacity: 1,
  },
  {
    id: "estatistica_bovino",
    name: "Evolução do Rebanho Bovino",
    layer: "bovino1989_2018",
    url: "https://geoportal.to.gov.br/geoserver/estatistica/wms",
    zIndex: 4,
    opacity: 0.7,
  },
  {
    id: "estatistica_bubalinos",
    name: "Evolução do Rebanho Bubalino",
    layer: "bubalinos1989_2018",
    url: "https://geoportal.to.gov.br/geoserver/estatistica/wms",
    zIndex: 4,
    opacity: 0.7,
  },
  {
    id: "estatistica_caprino",
    name: "Evolução do Rebanho Caprino",
    layer: "caprino1989_2018",
    url: "https://geoportal.to.gov.br/geoserver/estatistica/wms",
    zIndex: 4,
    opacity: 0.7,
  },
  {
    id: "estatistica_equinos",
    name: "Rebanho de Equinos",
    layer: "equinos",
    url: "https://geoportal.to.gov.br/geoserver/estatistica/wms",
    zIndex: 4,
    opacity: 0.7,
  },
  {
    id: "estatistica_banana",
    name: "Produção de Banana",
    layer: "lavoura_permanente_banana_1989a2018",
    url: "https://geoportal.to.gov.br/geoserver/estatistica/wms",
    zIndex: 4,
    opacity: 0.7,
  },
  {
    id: "estatistica_soja",
    name: "Área/Produção de Soja",
    layer: "lavoura_temporaria_soja_1989_2018",
    url: "https://geoportal.to.gov.br/geoserver/estatistica/wms",
    zIndex: 4,
    opacity: 0.7,
  },
  {
    id: "estatistica_milho",
    name: "Área/Produção de Milho",
    layer: "lavoura_temporaria_milho_1989_2018",
    url: "https://geoportal.to.gov.br/geoserver/estatistica/wms",
    zIndex: 4,
    opacity: 0.7,
  },
  {
    id: "estatistica_arroz",
    name: "Área/Produção de Arroz",
    layer: "lavoura_temporaria_arroz_1989_2018",
    url: "https://geoportal.to.gov.br/geoserver/estatistica/wms",
    zIndex: 4,
    opacity: 0.7,
  },
  {
    id: "estatistica_mandioca",
    name: "Área/Produção de Mandioca",
    layer: "lavoura_temporaria_mandioca_1989_2018",
    url: "https://geoportal.to.gov.br/geoserver/estatistica/wms",
    zIndex: 4,
    opacity: 0.7,
  },
  {
    id: "estatistica_pib",
    name: "PIB e PIB per capita por Município",
    layer: "pib_e_pib_por_capita",
    url: "https://geoportal.to.gov.br/geoserver/estatistica/wms",
    zIndex: 4,
    opacity: 0.7,
  },
  {
    id: "estatistica_dengue",
    name: "Casos Prováveis de Dengue",
    layer: "numero_casos_dengue",
    url: "https://geoportal.to.gov.br/geoserver/estatistica/wms",
    zIndex: 4,
    opacity: 0.7,
  },
  {
    id: "ferrovias",
    name: "Ferrovias",
    layer: "ferrovias_2019",
    url: "https://geoportal.to.gov.br/geoserver/base_tematica_tocantins/wms",
    zIndex: 4,
    opacity: 1,
  },
  {
    id: "ferrovias_patios",
    name: "Ferrovias Pátios",
    layer: "ferrovia_patios_2019",
    url: "https://geoportal.to.gov.br/geoserver/base_tematica_tocantins/wms",
    zIndex: 4,
    opacity: 1,
  },
  {
    id: "geracao_energia",
    name: "Geração de Energia",
    layer: "base_tematica_tocantins:geracao_de_energia",
    url: "https://geoportal.to.gov.br/geoserver/base_tematica_tocantins/wms",
    zIndex: 4,
    opacity: 1,
  },
  {
    id: "localidades_2022",
    name: "Localidades 2022",
    layer: "base_tematica_tocantins:localidade_2022",
    url: "https://geoportal.to.gov.br/geoserver/base_tematica_tocantins/wms",
    zIndex: 3,
    opacity: 1,
  },
  {
    id: "rodovias_2024",
    name: "Rodovia 2024",
    layer: "base_tematica_tocantins:rodovia_2024",
    url: "https://geoportal.to.gov.br/geoserver/base_tematica_tocantins/wms",
    zIndex: 4,
    opacity: 1,
  },
  {
    id: "limite_estadual_2022_a",
    name: "Limite Estadual 2022 A",
    layer: "base_tematica_tocantins:LimiteEstadual_AGM_TO_2022_A",
    url: "https://geoportal.to.gov.br/geoserver/base_tematica_tocantins/wms",
    zIndex: 1,
    opacity: 1,
  },
  {
    id: "limite_municipal_2022_l",
    name: "Limite Municipal 2022 L",
    layer: "base_tematica_tocantins:LimiteMunicipal_AGM_TO_2022_L",
    url: "https://geoportal.to.gov.br/geoserver/base_tematica_tocantins/wms",
    zIndex: 2,
    opacity: 1,
  },
  {
    id: "terras_indigenas",
    name: "Terras Indígenas",
    layer: "base_tematica_tocantins:terras_indigenas_2019",
    url: "https://geoportal.to.gov.br/geoserver/base_tematica_tocantins/wms",
    zIndex: 5,
    opacity: 1,
  },
  {
    id: "bacias_hidrograficas",
    name: "Bacias Hidrográficas",
    layer: "base_tematica_tocantins:bacias_hidrograficas_2012",
    url: "https://geoportal.to.gov.br/geoserver/base_tematica_tocantins/wms",
    zIndex: 2,
    opacity: 1,
  },
  {
    id: "sistemas_hidrograficos",
    name: "Sistemas Hidrográficos",
    layer: "base_tematica_tocantins:sistemas_hidrograficos_2012",
    url: "https://geoportal.to.gov.br/geoserver/base_tematica_tocantins/wms",
    zIndex: 2,
    opacity: 1,
  },
  {
    id: "subbacias_hidrograficas",
    name: "Sub-bacias Hidrográficas",
    layer: "base_tematica_tocantins:subbacias_hidrograficas_2012",
    url: "https://geoportal.to.gov.br/geoserver/base_tematica_tocantins/wms",
    zIndex: 2,
    opacity: 1,
  },
  {
    id: "precipitacao_media_anual",
    name: "Precipitação Média Anual (1990-2019)",
    layer: "base_tematica_tocantins:prectanual_1m_gcs_a",
    url: "https://geoportal.to.gov.br/geoserver/base_tematica_tocantins/wms",
    zIndex: 6,
    opacity: 0.7,
  },
  {
    id: "regionalizacao_climatica",
    name: "Regionalização Climática",
    layer: "base_tematica_tocantins:regionalizacao_climatica_2020",
    url: "https://geoportal.to.gov.br/geoserver/base_tematica_tocantins/wms",
    zIndex: 6,
    opacity: 0.7,
  },
  {
    id: "cobertura_uso_2015",
    name: "Cobertura e Uso da Terra 2015",
    layer: "cobertura_uso_2015_zoneamento",
    url: "https://geoportal.to.gov.br/geoserver/zoneamento_ecologico_economico/wms",
    zIndex: 5,
    opacity: 0.7,
  },
  {
    id: "geologia_ambientes",
    name: "Geologia Ambientes",
    layer: "base_tematica_tocantins:geologia_ambientes_2012",
    url: "https://geoportal.to.gov.br/geoserver/base_tematica_tocantins/wms",
    zIndex: 5,
    opacity: 0.7,
  },
  {
    id: "geomorfologia_dominios",
    name: "Geomorfologia Domínios",
    layer: "base_tematica_tocantins:geomorfologia_dominios_2012",
    url: "https://geoportal.to.gov.br/geoserver/base_tematica_tocantins/wms",
    zIndex: 5,
    opacity: 0.7,
  },
  {
    id: "geomorfologia_unidades",
    name: "Geomorfologia Unidades",
    layer: "base_tematica_tocantins:geomorfologia_unidades_2012",
    url: "https://geoportal.to.gov.br/geoserver/base_tematica_tocantins/wms",
    zIndex: 5,
    opacity: 0.7,
  },
  {
    id: "pedologia",
    name: "Pedologia",
    layer: "base_tematica_tocantins:pedologia_2012",
    url: "https://geoportal.to.gov.br/geoserver/base_tematica_tocantins/wms",
    zIndex: 5,
    opacity: 0.7,
  },
  {
    id: "plano_uso_vegetacao",
    name: "Plano de Uso Vegetação",
    layer: "base_tematica_tocantins:plano_uso_potencial_vegetacao",
    url: "https://geoportal.to.gov.br/geoserver/base_tematica_tocantins/wms",
    zIndex: 5,
    opacity: 0.7,
  },
  {
    id: "regioes_fitoecologicas",
    name: "Regiões Fitoecológicas",
    layer: "base_tematica_tocantins:fitoecologico_1",
    url: "https://geoportal.to.gov.br/geoserver/base_tematica_tocantins/wms",
    zIndex: 5,
    opacity: 0.7,
  },
];
