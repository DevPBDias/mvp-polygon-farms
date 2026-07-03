# 🗺️ MVP Polygon Farms

Aplicação web para **delimitação, edição e gestão de áreas rurais** sobre mapa interativo, com suporte a camadas WMS do GeoPortal do Governo do Tocantins.

Construída com **Next.js 16**, **React 19**, **OpenLayers 10** e **TypeScript**.

---

## Sumário

- [Pré-requisitos](#pré-requisitos)
- [Instalação e execução](#instalação-e-execução)
- [Funcionalidades](#funcionalidades)
  - [Mapa interativo](#mapa-interativo)
  - [Alternar camada base](#alternar-camada-base)
  - [Desenhar fazenda](#desenhar-fazenda)
  - [Editar polígono](#editar-polígono)
  - [Salvar e gerenciar fazendas](#salvar-e-gerenciar-fazendas)
  - [Camadas WMS](#camadas-wms)
  - [Exportar e importar](#exportar-e-importar)
- [Arquitetura do projeto](#arquitetura-do-projeto)
- [Como adicionar novas camadas WMS](#como-adicionar-novas-camadas-wms)
- [Stack tecnológica](#stack-tecnológica)

---

## Pré-requisitos

- **Node.js** ≥ 18
- **npm** ≥ 9

---

## Instalação e execução

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev
```

Acesse **http://localhost:3000** no navegador.

```bash
# Verificar tipos e gerar build de produção
npm run build
```

---

## Funcionalidades

### Mapa interativo

O mapa é exibido inicialmente em modo de leitura (tamanho reduzido). Clique em **"Expandir Mapa"** no canto inferior direito para entrar no modo de edição em tela cheia, onde todas as ferramentas ficam disponíveis.

Para sair do modo de edição, clique em **"Minimizar"** no canto superior direito.

---

### Alternar camada base

No canto **inferior esquerdo** há dois botões:

| Botão | Ação |
|-------|------|
| 🗺️ **Mapa** | Exibe o mapa padrão OpenStreetMap |
| 🌐 **Satélite** | Exibe imagem de satélite (Esri World Imagery) |

A troca ocorre instantaneamente. Todas as camadas WMS e polígonos desenhados permanecem visíveis em qualquer modo.

---

### Desenhar fazenda

1. Expanda o mapa para o modo de tela cheia.
2. Clique no botão **✏️ (lápis)** na barra superior central.
3. Clique no mapa para adicionar os vértices do polígono.
4. **Dê duplo clique** no último ponto para fechar e finalizar o polígono.
5. A área (em **hectares**) e o perímetro (em **km**) são calculados e exibidos automaticamente no painel lateral direito.

> **Atenção:** iniciar um novo desenho descarta o polígono atual não salvo.

---

### Editar polígono

Após finalizar o desenho (ou carregar uma fazenda salva):

- **Arraste qualquer vértice** para reposicioná-lo.
- As métricas de área e perímetro são recalculadas em tempo real após cada modificação.

---

### Salvar e gerenciar fazendas

#### Salvar nova fazenda

Após desenhar um polígono, um formulário aparece no painel direito:

1. Digite o **nome da fazenda**.
2. Clique em **"Salvar Fazenda"**.

Os dados são persistidos no **LocalStorage** do navegador — sem necessidade de servidor ou banco de dados.

#### Listar fazendas salvas

No painel **lateral esquerdo**, aba **"Fazendas"**, cada item exibe:
- Nome da fazenda
- Área em hectares
- Perímetro em km
- Data de criação

Clique em qualquer fazenda para **carregá-la** no mapa e centralizá-la na tela.

#### Editar fazenda salva

1. Clique na fazenda na lista para carregá-la.
2. Ajuste o polígono arrastando os vértices.
3. No painel direito, surgirá o formulário **"Editar Fazenda"** com o nome preenchido.
4. Altere o nome se desejar e clique em **"Salvar Alterações"**.

#### Excluir fazenda

Clique no ícone 🗑️ ao lado da fazenda na lista. Uma caixa de confirmação aparecerá antes da exclusão definitiva.

#### Histórico

A aba **"Histórico"** no painel esquerdo exibe todas as fazendas ordenadas da mais recente para a mais antiga, com data e hora de criação.

---

### Camadas WMS

O painel esquerdo possui uma terceira aba: **"Camadas"**.

Atualmente há **33 camadas WMS** configuradas a partir do [GeoPortal do Governo do Tocantins](https://geoportal.to.gov.br), organizadas nos workspaces:

| Workspace / Serviço | Exemplos de camadas |
|---------------------|---------------------|
| `base_tematica_tocantins` | Limites municipais, sedes, rodovias, ferrovias, hidrografia, geologia, solos... |
| `estatistica` | Rebanho bovino, soja, milho, PIB, dengue... |
| `zoneamento_ecologico_economico` | Cobertura e uso da terra 2015 |

A lista completa com nomes técnicos está em **[WMS_CATALOG.md](./WMS_CATALOG.md)**.

**Como usar:**

- Marque o checkbox de uma camada para **exibi-la** sobre o mapa.
- Desmarque para **ocultá-la**.
- Cada camada funciona de forma **independente** — é possível ativar várias ao mesmo tempo.
- Um **badge numérico** na aba "Camadas" indica quantas estão ativas no momento.

As camadas WMS ficam **acima do mapa base** (OSM ou Satélite) e **abaixo dos polígonos desenhados**, garantindo a ordem visual correta.

> **Nota:** as camadas dependem de disponibilidade do GeoServer do Governo do Tocantins. Em caso de indisponibilidade, a aplicação continua funcionando normalmente — apenas os tiles da camada afetada não serão exibidos.

---

### Exportar e importar

Os botões no canto **inferior direito** oferecem três ações:

| Ícone | Ação |
|-------|------|
| ⬇️ | **Exportar GeoJSON** — baixa o polígono atual como arquivo `.geojson` |
| 🖼️ | **Exportar Imagem PNG** — salva uma captura do mapa como imagem |
| ⬆️ | **Importar GeoJSON** — carrega um arquivo `.geojson` ou `.json` no mapa |

---

## Arquitetura do projeto

```
src/
├── app/                        # Next.js App Router
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   ├── farm/
│   │   ├── SidePanel.tsx       # Painel esquerdo (abas: Fazendas, Histórico, Camadas)
│   │   ├── FarmList.tsx
│   │   ├── FarmHistory.tsx
│   │   └── FarmForm.tsx        # Formulário de salvar/editar fazenda
│   ├── map/
│   │   ├── MapView.tsx         # Orquestrador principal (hooks + layout)
│   │   ├── MapContainer.tsx    # Container OL + botão fullscreen
│   │   └── CoordinatesPanel.tsx
│   ├── toolbar/
│   │   ├── Toolbar.tsx         # Botões desenhar / limpar
│   │   ├── AreaPanel.tsx       # Métricas de área e perímetro
│   │   ├── ExportPanel.tsx     # Exportar / importar
│   │   ├── LayerSwitcher.tsx   # Alternador OSM ↔ Satélite
│   │   └── WmsLayersPanel.tsx  # Checkboxes das camadas WMS
│   └── ui/
│       ├── Toast.tsx
│       └── ConfirmationModal.tsx
│
├── hooks/
│   ├── useMap.ts               # Inicialização do mapa OL
│   ├── useFarmDrawing.ts       # Desenho, edição e métricas do polígono
│   ├── useFarmStorage.ts       # CRUD no LocalStorage
│   ├── useLayerSwitcher.ts     # Troca de camada base OSM ↔ Satélite
│   └── useWmsLayers.ts         # Ciclo de vida das camadas WMS
│
├── lib/map/
│   ├── wmsLayersConfig.ts      # ⭐ Configuração declarativa das camadas WMS
│   ├── createWmsLayer.ts       # Fábrica OL para TileLayer WMS
│   ├── createMap.ts
│   ├── createDrawLayer.ts
│   ├── createSatelliteLayer.ts
│   ├── createDrawInteraction.ts
│   ├── createModifyInteraction.ts
│   ├── calculateArea.ts
│   ├── calculatePerimeter.ts
│   ├── getPolygonCoordinates.ts
│   ├── exportGeoJson.ts
│   ├── importGeoJson.ts
│   ├── exportMapAsImage.ts
│   ├── downloadFile.ts
│   ├── clearFeatures.ts
│   ├── formatArea.ts
│   ├── formatDistance.ts
│   ├── styles.ts
│   └── constants.ts
│
└── types/
    ├── farm.types.ts
    └── map.types.ts
```

### Ordem de renderização das camadas no mapa

| zIndex | Camada |
|--------|--------|
| 0 | OSM / Satélite (camada base) |
| 1–9 | Camadas WMS |
| 10 | Polígonos desenhados |
| — | Interações de desenho / edição |

---

## Como adicionar novas camadas WMS

Todo o sistema de camadas WMS é **dirigido por configuração**. Adicionar uma nova camada exige a alteração de **um único arquivo**:

```
src/lib/map/wmsLayersConfig.ts
```

### Passo a passo

Abra o arquivo e adicione um novo objeto ao array `WMS_LAYERS_CONFIG`:

```ts
// ✅ Exemplo: camada de workspace padrão (base_tematica_tocantins)
{
  id: "nova_camada",           // ID único (snake_case, sem espaços)
  name: "Nova Camada",         // Nome exibido no painel de camadas
  layer: "workspace:layer",    // Nome técnico (ver WMS_CATALOG.md)
  url: "https://geoportal.to.gov.br/geoserver/base_tematica_tocantins/wms", // URL do workspace
  zIndex: 4,                   // Ordem (1–9; maior = acima)
  opacity: 1,                  // Opcional: 0.0 a 1.0 (padrão: 1)
},

// ✅ Exemplo: camada de workspace de estatística
{
  id: "bovino",
  name: "Rebanho Bovino",
  layer: "bovino1989_2018",
  url: "https://geoportal.to.gov.br/geoserver/estatistica/wms",
  zIndex: 4,
  opacity: 0.7,
},
```

> 💡 Consulte **[WMS_CATALOG.md](./WMS_CATALOG.md)** para a lista completa de camadas disponíveis com seus nomes técnicos e URLs corretas.

### O que acontece automaticamente

Ao salvar o arquivo, **sem alterar nenhum outro código**:

- ✅ O checkbox aparece no painel "Camadas" do `SidePanel`
- ✅ A camada é criada e adicionada ao mapa (inicialmente oculta)
- ✅ O toggle liga/desliga funciona automaticamente
- ✅ O badge contador na aba é atualizado

### Interface `WmsLayerConfig`

| Campo | Tipo | Obrigatório | Descrição |
|-------|------|-------------|-----------|
| `id` | `string` | ✅ | Identificador único interno (ex: `"rodovias"`) |
| `name` | `string` | ✅ | Rótulo exibido no painel (ex: `"Rodovias"`) |
| `layer` | `string` | ✅ | Nome da camada no GeoServer (`"workspace:layer"` ou `"layer"`) |
| `url` | `string` | — | URL base do workspace WMS. Se omitido, usa o endpoint global `ows` |
| `zIndex` | `number` | — | Ordem de sobreposição entre 1 e 9 (padrão: `2`) |
| `opacity` | `number` | — | Opacidade inicial de 0 a 1 (padrão: `1`) |

### Workspaces WMS disponíveis no GeoPortal do Tocantins

| Workspace | URL Base |
|-----------|----------|
| Global (todos os workspaces) | `https://geoportal.to.gov.br/geoserver/ows` |
| Base Temática Tocantins | `https://geoportal.to.gov.br/geoserver/base_tematica_tocantins/wms` |
| Estatística | `https://geoportal.to.gov.br/geoserver/estatistica/wms` |
| Zoneamento Ecológico-Econômico | `https://geoportal.to.gov.br/geoserver/zoneamento_ecologico_economico/wms` |
| Imagens de Satélite | `https://geoportal.to.gov.br/geoserver/imagens/wms` |
| Base Temática Palmas | `https://geoportal.to.gov.br/geoserver/base_tematica_palmas/wms` |

Para descobrir os nomes de camadas de um workspace específico:

```
https://geoportal.to.gov.br/geoserver/{workspace}/wms?SERVICE=WMS&VERSION=1.1.1&REQUEST=GetCapabilities
```

---

## Stack tecnológica

| Tecnologia | Versão | Papel |
|-----------|--------|-------|
| [Next.js](https://nextjs.org) | 16.2.7 | Framework React com App Router |
| [React](https://react.dev) | 19.2.4 | UI e gerenciamento de estado |
| [OpenLayers](https://openlayers.org) | 10.x | Renderização do mapa e interações |
| [TypeScript](https://www.typescriptlang.org) | 5.x | Tipagem estática |
| [Tailwind CSS](https://tailwindcss.com) | 4.x | Estilização utilitária |
| [Lucide React](https://lucide.dev) | 1.x | Ícones |
| [html2canvas](https://html2canvas.hertzen.com) | 1.x | Exportação do mapa como imagem |
