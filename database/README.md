# 🗄️ Módulo de Importação Geoespacial & PostGIS

Este módulo é um pipeline independente para validação, sanitização e ingestão de bases geográficas (como CAR e SIGEF) para o PostgreSQL/PostGIS hospedado no Supabase.

O frontend consome exclusivamente as tabelas definitivas através da API do Supabase, garantindo performance e integridade de dados.

## Estrutura de Diretórios

```text
database/
├── imports/
│   ├── car/           # Local para colocar o arquivo car.geojson
│   └── sigef/         # Local para colocar o arquivo sigef.geojson
├── scripts/
│   ├── validate.ts       # Validador de geometrias e atributos
│   ├── import-car.ts     # Ingestão do CAR
│   ├── import-sigef.ts   # Ingestão do SIGEF
│   └── rebuild-indexes.ts# Reconstrução de índices espaciais
├── sql/
│   ├── create_tables.sql  # Definição de tabelas oficiais e temporárias
│   ├── create_indexes.sql # Índices espaciais GiST e busca textual
│   └── functions.sql      # Métodos de promoção (ST_MakeValid, ST_Transform)
└── README.md
```

## Como configurar o Banco de Dados

1. Copie e execute as queries em `sql/create_tables.sql`, `sql/create_indexes.sql` e `sql/functions.sql` no console SQL do Supabase.
2. Certifique-se de configurar as variáveis de ambiente no arquivo `.env.local` na raiz do projeto:
   * `NEXT_PUBLIC_SUPABASE_URL`
   * `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   * `SUPABASE_SERVICE_ROLE_KEY` (Chave de privilégio de escrita, necessária para scripts de importação)

## Como executar as Importações

Para rodar a importação localmente ou em ambiente de deploy, coloque o arquivo `car.geojson` em `database/imports/car/` e o arquivo `sigef.geojson` em `database/imports/sigef/`, e execute:

```bash
# Executa importador do CAR
npx ts-node database/scripts/import-car.ts

# Executa importador do SIGEF
npx ts-node database/scripts/import-sigef.ts

# Reconstrói os índices
npx ts-node database/scripts/rebuild-indexes.ts
```
