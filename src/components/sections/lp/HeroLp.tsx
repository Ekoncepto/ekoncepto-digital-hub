import { whatsappLink, socialProof } from '@/config/site';

const entregas = [
  'Análise da sua operação atual nos marketplaces',
  'As 3 maiores oportunidades de faturamento',
  'Um plano de ação para os próximos 90 dias',
];

const marketplaces = [
  { src: '/images/marketplaces/mercado-livre.svg', alt: 'Mercado Livre' },
  { src: '/images/marketplaces/amazon.svg', alt: 'Amazon' },
  { src: '/images/marketplaces/shopee.svg', alt: 'Shopee' },
];

/**
 * Topo da página: promessa direta à esquerda e a oferta do diagnóstico à direita.
 */
export const HeroLp = () => {
  const stats = [
    { value: socialProof.totalRevenue, label: socialProof.totalRevenueDescription },
    { value: socialProof.brandsServed, label: 'marcas aceleradas' },
    { value: socialProof.averageGrowth, label: socialProof.averageGrowthDescription },
    { value: socialProof.nps, label: 'NPS dos clientes' },
  ];

  return (
    <section id="hero" className="bg-[#0b1210] text-white">
      <div className="container mx-auto px-5 sm:px-6 pt-14 md:pt-24">
        <div className="grid gap-12 lg:grid-cols-[1.45fr_1fr] lg:items-end">
          <div>
            <p className="ek-enter mb-5 text-sm font-semibold text-[#0fea81]">
              Especialistas que estiveram dentro do Mercado Livre
            </p>
            <h1 className="ek-title ek-enter [animation-delay:80ms] text-5xl sm:text-6xl lg:text-7xl">
              Sua marca vendendo mais nos marketplaces, com método.
            </h1>
            <p className="ek-enter [animation-delay:180ms] mt-6 max-w-xl text-lg md:text-xl leading-relaxed text-gray-200">
              Somos uma consultoria que cuida da sua operação no Mercado Livre, Amazon e Shopee: anúncios, mídia, preço e logística, junto com o seu time.
            </p>
          </div>

          <div className="ek-enter [animation-delay:280ms] border-t-4 border-[#0fea81] bg-white/[0.04] p-6 md:p-8">
            <h2 className="text-xl font-bold mb-4">Diagnóstico gratuito</h2>
            <ul className="mb-7 divide-y divide-white/10 text-gray-300">
              {entregas.map(entrega => (
                <li key={entrega} className="py-3">
                  {entrega}
                </li>
              ))}
            </ul>
            <a
              href={whatsappLink('hero')}
              target="_blank"
              rel="noopener noreferrer"
              className="ek-btn w-full text-lg"
            >
              Quero meu diagnóstico gratuito
            </a>
            <p className="mt-3 text-center text-sm text-gray-400">
              Sem compromisso · Resposta em até 1 dia útil
            </p>
          </div>
        </div>

        <dl className="mt-14 md:mt-20 grid divide-y divide-white/10 border-t border-white/15 py-3 md:flex md:flex-wrap md:justify-between md:gap-x-10 md:gap-y-8 md:divide-y-0 md:py-8">
          {stats.map(stat => (
            <div
              key={stat.label}
              className="grid grid-cols-[10.5rem_1fr] items-center gap-4 py-4 md:flex md:flex-col-reverse md:items-start md:justify-end md:gap-0 md:py-0"
            >
              <dt className="order-2 text-base md:order-none md:text-sm text-gray-300">{stat.label}</dt>
              <dd className="ek-title tabular-nums whitespace-nowrap text-4xl md:text-5xl text-[#0fea81]">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="bg-white">
        <ul className="container mx-auto flex flex-wrap items-center justify-center gap-x-7 md:gap-x-14 gap-y-5 px-4 md:px-6 py-6">
          {marketplaces.map(item => (
            <li key={item.alt}>
              <img src={item.src} alt={item.alt} className="h-6 md:h-9 w-auto" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default HeroLp;
