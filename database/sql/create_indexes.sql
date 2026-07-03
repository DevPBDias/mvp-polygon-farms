-- Índices Espaciais GiST para performance de consulta
CREATE INDEX IF NOT EXISTS car_imoveis_geom_idx ON public.car_imoveis USING GIST(geom);
CREATE INDEX IF NOT EXISTS sigef_imoveis_geom_idx ON public.sigef_imoveis USING GIST(geom);

-- Índices B-Tree para buscas de códigos e identificadores
CREATE INDEX IF NOT EXISTS car_imoveis_cod_idx ON public.car_imoveis(cod_imovel);
CREATE INDEX IF NOT EXISTS sigef_imoveis_cod_idx ON public.sigef_imoveis(cod_parcela);
