export type LayerSource = "wms" | "postgis";

export interface AppLayerConfig {
  /** Identificador único da camada */
  id: string;
  /** Nome amigável de exibição no painel */
  name: string;
  /** Tipo de origem de dados: 'wms' ou 'postgis' */
  source: LayerSource;
  /** Nome técnico da camada no GeoServer (apenas para source: 'wms') */
  layer?: string;
  /** URL customizada do serviço (opcional, para WMS e PostGIS) */
  url?: string;
  /** Nome da tabela no PostGIS (apenas para source: 'postgis') */
  tableName?: string;
  /** Cor de preenchimento/borda do vetor (opcional, formato rgba ou hex) */
  styleColor?: string;
  /** Ordem de renderização no mapa (z-index) */
  zIndex?: number;
  /** Opacidade padrão da camada (0 a 1) */
  opacity?: number;
}
