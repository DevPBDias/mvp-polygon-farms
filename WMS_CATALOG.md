# Catálogo de Camadas WMS - Geoportal do Tocantins

Este documento lista e descreve todas as camadas geográficas disponíveis em cada serviço WMS do Geoportal do Tocantins, estruturado a partir da consulta aos metadados oficiais (`GetCapabilities`).

Para usar qualquer camada no mapa da aplicação, você tem duas opções:

1. **Usando a URL Global (`https://geoportal.to.gov.br/geoserver/ows`):**
   * Informe o nome técnico completo da camada com o prefixo do workspace (ex: `estatistica:bovino1989_2018`).
2. **Usando a URL Específica do Workspace:**
   * Configure o campo `url` no config (ex: `https://geoportal.to.gov.br/geoserver/estatistica/wms`) e utilize apenas o nome técnico simples (ex: `bovino1989_2018`).

---

## 📊 1. Estatística
**URL Base:** `https://geoportal.to.gov.br/geoserver/estatistica/wms`

Camadas com dados demográficos e agropecuários do Tocantins:

| Nome Técnico (`layer`) | Título / Descrição |
| :--- | :--- |
| `bovino1989_2018` | Evolução do Rebanho Bovino (1989-2018) |
| `bubalinos1989_2018` | Evolução do Rebanho Bubalino |
| `caprino1989_2018` | Evolução do Rebanho Caprino |
| `equinos` | Rebanho de Equinos |
| `lavoura_permanente_banana_1989a2018` | Produção de Banana |
| `lavoura_temporaria_soja_1989_2018` | Área/Produção de Soja |
| `lavoura_temporaria_milho_1989_2018` | Área/Produção de Milho |
| `lavoura_temporaria_arroz_1989_2018` | Área/Produção de Arroz |
| `lavoura_temporaria_mandioca_1989_2018` | Área/Produção de Mandioca |
| `pib_e_pib_por_capita` | PIB e PIB per capita por Município |
| `numero_casos_dengue` | Casos Prováveis de Dengue |

---

## 📐 2. Base Temática Tocantins
**URL Base:** `https://geoportal.to.gov.br/geoserver/base_tematica_tocantins/wms`

Camadas temáticas oficiais de planejamento físico, infraestrutura e limites políticos do Estado:

| Nome Técnico (`layer`) | Título / Descrição |
| :--- | :--- |
| `ferrovias_2019` | Malha Ferroviária de 2019 |
| `ferrovia_patios_2019` | Pátios Ferroviários de 2019 |
| `base_tematica_tocantins:geracao_de_energia` | Estações e Usinas Geradoras de Energia |
| `base_tematica_tocantins:sedes` | Sedes Municipais (Cidades) |
| `base_tematica_tocantins:localidade_2022` | Localidades e Vilas Cadastradas em 2022 |
| `base_tematica_tocantins:rodovia_2024` | Malha Rodoviária Estadual e Federal (2024) |
| `base_tematica_tocantins:LimiteEstadual_AGM_TO_2022_A` | Limite Estadual Territorial do Tocantins (2022) |
| `base_tematica_tocantins:LimiteMunicipal_AGM_TO_2022_L` | Linhas Divisórias de Limites Municipais (2022) |
| `base_tematica_tocantins:LimiteMunicipal_AGM_TO_2022_A` | Áreas Municipais (Polígonos dos Municípios) (2022) |
| `base_tematica_tocantins:terras_indigenas_2019` | Demarcação de Terras Indígenas (2019) |
| `base_tematica_tocantins:bacias_hidrograficas_2012` | Bacias Hidrográficas do Tocantins (2012) |
| `base_tematica_tocantins:sistemas_hidrograficos_2012` | Grandes Sistemas Hidrográficos (2012) |
| `base_tematica_tocantins:subbacias_hidrograficas_2012` | Sub-bacias Hidrográficas do Tocantins (2012) |
| `base_tematica_tocantins:prectanual_1m_gcs_a` | Precipitação Média Anual (1990 a 2019) |
| `base_tematica_tocantins:regionalizacao_climatica_2020` | Regiões Climáticas do Estado (2020) |
| `base_tematica_tocantins:geologia_ambientes_2012` | Compartimentação e Ambientes Geológicos (2012) |
| `base_tematica_tocantins:geomorfologia_dominios_2012` | Domínios Geomórficos (2012) |
| `base_tematica_tocantins:geomorfologia_unidades_2012` | Unidades Geomórficas (Relevo) (2012) |
| `base_tematica_tocantins:pedologia_2012` | Classificação de Solos (Pedologia) (2012) |
| `base_tematica_tocantins:plano_uso_potencial_vegetacao` | Plano de Uso e Aptidão da Vegetação |
| `base_tematica_tocantins:fitoecologico_1` | Regiões Fitoecológicas e Cobertura Vegetal |

---

## 🌿 3. Zoneamento Ecológico-Econômico (ZEE)
**URL Base:** `https://geoportal.to.gov.br/geoserver/zoneamento_ecologico_economico/wms`

Camadas de ordenamento territorial ecológico e zoneamento ambiental:

| Nome Técnico (`layer`) | Título / Descrição |
| :--- | :--- |
| `cobertura_uso_2015_zoneamento` | Cobertura e Uso da Terra para o Zoneamento (2015) |
