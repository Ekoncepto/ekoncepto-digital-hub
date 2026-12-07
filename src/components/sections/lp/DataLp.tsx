import { whatsappLink } from '@/config/site';

const paineis = [
  {
    titulo: 'Vendas',
    texto: 'Faturamento, pedidos e ticket médio por produto, para ver o que puxa o resultado.',
  },
  {
    titulo: 'Mídia',
    texto: 'Investimento e retorno dos anúncios, para cortar o que não paga a conta.',
  },
  {
    titulo: 'Concorrência e preço',
    texto: 'Como os concorrentes se posicionam e onde o seu preço perde ou deixa margem.',
  },
  {
    titulo: 'Oportunidades',
    texto: 'Palavras-chave e produtos com procura onde ainda há espaço para crescer.',
  },
];

// Alturas apenas decorativas: o painel é uma ilustração, sem dados reais.
const barras = [38, 46, 42, 55, 51, 63, 60, 72, 69, 81, 88, 96];
const linhas = [86, 64, 47, 33];

/** Serviço à parte: dados e dashboards de Mercado Livre. */
export const DataLp = () => (
  <section id="dados" className="py-20 md:py-28 bg-[#0b1210] text-white">
    <div className="container mx-auto grid gap-12 px-5 sm:px-6 lg:grid-cols-2 lg:gap-16">
      <div>
        <p className="mb-4 text-sm font-semibold text-[#0fea81]">Serviço à parte</p>
        <h2 className="ek-title text-4xl md:text-5xl mb-5">
          Dados e dashboards para quem vende no Mercado Livre
        </h2>
        <p className="mb-8 max-w-xl text-lg text-gray-300">
          Com tecnologia própria, organizamos os dados da sua operação e do mercado em painéis que
          mostram onde agir.
        </p>

        <ul className="mb-9 border-t border-white/20">
          {paineis.map(painel => (
            <li
              key={painel.titulo}
              className="grid gap-1 border-b border-white/20 py-4 sm:grid-cols-[12rem_1fr] sm:gap-6"
            >
              <h3 className="font-bold">{painel.titulo}</h3>
              <p className="text-gray-300">{painel.texto}</p>
            </li>
          ))}
        </ul>

        <a href={whatsappLink('dados')} target="_blank" rel="noopener noreferrer" className="ek-btn">
          Quero ver os painéis
        </a>
      </div>

      <figure className="self-center">
        <div className="rounded-lg border border-white/15 bg-white/[0.04] p-5 md:p-7" aria-hidden="true">
          <div className="mb-6 grid grid-cols-3 gap-3">
            {['Vendas', 'Mídia', 'Preço'].map(nome => (
              <div key={nome} className="rounded-md border border-white/10 p-3">
                <p className="text-xs text-gray-400">{nome}</p>
                <div className="mt-3 h-2 w-3/4 rounded-full bg-white/25" />
                <div className="mt-2 h-2 w-1/2 rounded-full bg-[#0fea81]/60" />
              </div>
            ))}
          </div>

          <div className="flex h-44 items-end gap-2 border-b border-white/15">
            {barras.map((altura, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-sm bg-[#0fea81]"
                style={{ height: `${altura}%`, opacity: 0.35 + (i / barras.length) * 0.65 }}
              />
            ))}
          </div>

          <div className="mt-6 space-y-4">
            {linhas.map(largura => (
              <div key={largura} className="flex items-center gap-4">
                <div className="h-2 w-20 rounded-full bg-white/20" />
                <div className="h-2 flex-1 rounded-full bg-white/10">
                  <div className="h-2 rounded-full bg-[#0fea81]/70" style={{ width: `${largura}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <figcaption className="mt-3 text-sm text-gray-400">
          Ilustração de painel, sem dados reais.
        </figcaption>
      </figure>
    </div>
  </section>
);

export default DataLp;
