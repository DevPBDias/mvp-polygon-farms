import { MapPin } from "lucide-react";

export function Description() {
  return (
    <div className="mx-auto mt-6 w-full max-w-7xl px-6">
      <div className="rounded-2xl border border-white/20 bg-green-100/20 p-6 shadow-[0_8px_32px_rgba(0,0,0,0.06)] backdrop-blur-md">
        <div className="flex flex-col gap-6">
          <div className="max-w-3xl">
            <h2 className="text-sm font-bold tracking-tight text-stone-850 flex items-center gap-2 sm:text-base text-black">
              <MapPin size={18} className="text-emerald-600" />
              Medição Geoespacial Simplificada
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-stone-600 sm:text-sm">
              Esta ferramenta de geoprocessamento permite desenhar limites
              territoriais de fazendas e propriedades rurais com precisão
              militar. Alterne entre mapa topográfico e de satélite para obter
              melhor visibilidade física, visualize métricas em tempo real e
              exporte seus limites em arquivos padronizados.
            </p>
          </div>

          {/* Stepper Timeline Section */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 relative">
            {/* Step 1 */}
            <div className="flex flex-col gap-2 relative">
              <div className="flex items-center gap-3">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-600 text-white font-bold text-xs shadow-md z-10 shrink-0">
                  1
                </div>
                <div className="hidden lg:block absolute left-7 right-0 top-3.5 h-[2px] bg-stone-250/60 -z-0"></div>
                <h4 className="text-xs font-bold text-stone-800">
                  Expanda o Mapa
                </h4>
              </div>
              <p className="text-[11px] text-stone-500 leading-relaxed pl-10 lg:pl-0">
                Clique no botão <strong>"Expandir Mapa"</strong> no canto
                inferior do mapa para entrar em modo de edição em tela cheia.
              </p>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col gap-2 relative">
              <div className="flex items-center gap-3">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-600 text-white font-bold text-xs shadow-md z-10 shrink-0">
                  2
                </div>
                <div className="hidden lg:block absolute left-7 right-0 top-3.5 h-[2px] bg-stone-250/60 -z-0"></div>
                <h4 className="text-xs font-bold text-stone-800">
                  Desenhe no Mapa
                </h4>
              </div>
              <p className="text-[11px] text-stone-500 leading-relaxed pl-10 lg:pl-0">
                Ative a ferramenta de desenho e clique nos limites da
                propriedade para traçar o polígono da fazenda.
              </p>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col gap-2 relative">
              <div className="flex items-center gap-3">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-600 text-white font-bold text-xs shadow-md z-10 shrink-0">
                  3
                </div>
                <div className="hidden lg:block absolute left-7 right-0 top-3.5 h-[2px] bg-stone-250/60 -z-0"></div>
                <h4 className="text-xs font-bold text-stone-800">
                  Mapeie Vértices
                </h4>
              </div>
              <p className="text-[11px] text-stone-500 leading-relaxed pl-10 lg:pl-0">
                Monitore o perímetro, área total em hectares e a lista de
                coordenadas de cada vértice em tempo real.
              </p>
            </div>

            {/* Step 4 */}
            <div className="flex flex-col gap-2 relative">
              <div className="flex items-center gap-3">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-600 text-white font-bold text-xs shadow-md z-10 shrink-0">
                  4
                </div>
                <h4 className="text-xs font-bold text-stone-800">
                  Salve & Exporte
                </h4>
              </div>
              <p className="text-[11px] text-stone-500 leading-relaxed pl-10 lg:pl-0">
                Insira o nome da fazenda para salvar em seu histórico local ou
                exporte como arquivo GeoJSON ou imagem PNG.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
