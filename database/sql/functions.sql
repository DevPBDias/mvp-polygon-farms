-- Função de busca espacial (RPC) para feições visíveis no viewport
CREATE OR REPLACE FUNCTION public.get_features_in_extent(
    table_name text,
    xmin double precision,
    ymin double precision,
    xmax double precision,
    ymax double precision
)
RETURNS TABLE (
    id text,
    properties jsonb,
    geojson text
) AS $$
DECLARE
    query_str text;
BEGIN
    query_str := format(
        'SELECT 
            id::text,
            row_to_json((SELECT d FROM (SELECT * ) d))::jsonb - ''geom'' as properties,
            ST_AsGeoJSON(geom) as geojson
         FROM %I
         WHERE geom && ST_MakeEnvelope($1, $2, $3, $4, 3857)',
        table_name
    );
    RETURN QUERY EXECUTE query_str USING xmin, ymin, xmax, ymax;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Função para promover dados do CAR da staging para a oficial
CREATE OR REPLACE FUNCTION public.promote_car_data()
RETURNS void AS $$
BEGIN
    -- Corrige geometrias inválidas na staging se houver
    UPDATE public.car_imoveis_import
    SET geom = ST_Multi(ST_CollectionExtract(ST_MakeValid(geom), 3))
    WHERE NOT ST_IsValid(geom);
    
    -- Remove geometrias vazias da staging
    DELETE FROM public.car_imoveis_import WHERE ST_IsEmpty(geom);

    -- Insere na tabela oficial convertendo para 3857 e tratando conflitos
    INSERT INTO public.car_imoveis (cod_imovel, area_ha, proprietario, geom)
    SELECT 
        cod_imovel,
        area_ha,
        proprietario,
        ST_Transform(geom, 3857)
    FROM public.car_imoveis_import
    ON CONFLICT (cod_imovel) DO UPDATE 
    SET 
        area_ha = EXCLUDED.area_ha,
        proprietario = EXCLUDED.proprietario,
        geom = EXCLUDED.geom,
        created_at = now();

    -- Limpa a staging
    DELETE FROM public.car_imoveis_import;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Função para promover dados do SIGEF da staging para a oficial
CREATE OR REPLACE FUNCTION public.promote_sigef_data()
RETURNS void AS $$
BEGIN
    -- Corrige geometrias inválidas na staging se houver
    UPDATE public.sigef_imoveis_import
    SET geom = ST_Multi(ST_CollectionExtract(ST_MakeValid(geom), 3))
    WHERE NOT ST_IsValid(geom);

    -- Remove geometrias vazias da staging
    DELETE FROM public.sigef_imoveis_import WHERE ST_IsEmpty(geom);

    -- Insere na tabela oficial convertendo para 3857 e tratando conflitos
    INSERT INTO public.sigef_imoveis (cod_parcela, area_ha, detentor, geom)
    SELECT 
        cod_parcela,
        area_ha,
        detentor,
        ST_Transform(geom, 3857)
    FROM public.sigef_imoveis_import
    ON CONFLICT (cod_parcela) DO UPDATE 
    SET 
        area_ha = EXCLUDED.area_ha,
        detentor = EXCLUDED.detentor,
        geom = EXCLUDED.geom,
        created_at = now();

    -- Limpa a staging
    DELETE FROM public.sigef_imoveis_import;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Função para reconstruir índices espaciais
CREATE OR REPLACE FUNCTION public.rebuild_spatial_indexes()
RETURNS void AS $$
BEGIN
    EXECUTE 'REINDEX TABLE public.car_imoveis';
    EXECUTE 'REINDEX TABLE public.sigef_imoveis';
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
