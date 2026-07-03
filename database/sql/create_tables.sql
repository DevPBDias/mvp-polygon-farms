-- Habilita a extensão PostGIS se não estiver habilitada
CREATE EXTENSION IF NOT EXISTS postgis;

-- Histórico de Importações
CREATE TABLE IF NOT EXISTS public.import_history (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    origem VARCHAR(50) NOT NULL,            -- 'CAR' ou 'SIGEF'
    arquivo VARCHAR(255) NOT NULL,
    data_importacao TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    quantidade_registros INTEGER DEFAULT 0,
    quantidade_erros INTEGER DEFAULT 0,
    duracao_segundos INTEGER DEFAULT 0,
    observacoes TEXT
);

-- Tabela CAR Oficial
CREATE TABLE IF NOT EXISTS public.car_imoveis (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    cod_imovel VARCHAR(100) UNIQUE NOT NULL,
    area_ha DOUBLE PRECISION,
    proprietario VARCHAR(255),
    geom GEOMETRY(MultiPolygon, 3857) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Tabela CAR Importação (Staging)
CREATE TABLE IF NOT EXISTS public.car_imoveis_import (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    cod_imovel VARCHAR(100),
    area_ha DOUBLE PRECISION,
    proprietario VARCHAR(255),
    geom GEOMETRY(MultiPolygon, 4674) -- CRS original do arquivo (SIRGAS 2000)
);

-- Tabela SIGEF Oficial
CREATE TABLE IF NOT EXISTS public.sigef_imoveis (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    cod_parcela VARCHAR(100) UNIQUE NOT NULL,
    area_ha DOUBLE PRECISION,
    detentor VARCHAR(255),
    geom GEOMETRY(MultiPolygon, 3857) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Tabela SIGEF Importação (Staging)
CREATE TABLE IF NOT EXISTS public.sigef_imoveis_import (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    cod_parcela VARCHAR(100),
    area_ha DOUBLE PRECISION,
    detentor VARCHAR(255),
    geom GEOMETRY(MultiPolygon, 4674)
);
