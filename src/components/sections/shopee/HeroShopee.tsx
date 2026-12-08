import { whatsappLink, socialProof } from '@/config/site';

const entregas = [
  'Análise da sua conta, anúncios e concorrência na Shopee',
  'As 3 maiores oportunidades de faturamento',
  'Um plano de ação para os próximos 90 dias',
];

const canais = [
  { src: '/images/marketplaces/shopee.svg', alt: 'Shopee' },
  { src: '/images/marketplaces/mercado-livre.svg', alt: 'Mercado Livre' },
  { src: '/images/marketplaces/amazon.svg', alt: 'Amazon' },
];

/** Topo da /shopee: laranja da campanha, promessa à esquerda e oferta à direita. */
export const HeroShopee = () => {
  const stats = [
    { value: socialProof.totalRevenue, label: socialProof.totalRevenueDescription },
    { value: socialProof.brandsServed, label: 'marcas aceleradas' },
    { value: socialProof.averageGrowth, label: socialProof.averageGrowthDescription },
    { value: socialProof.nps, label: 'NPS dos clientes' },
  ];

  return (
    <section id="hero" className="bg-[#EE4D2D] text-white">
      <div className="container mx-auto px-5 sm:px-6 pt-8 md:pt-10">
        <a href="/" aria-label="Ekoncepto" className="inline-block">
          <img
            src="/images/ekoncepto-logo branco.svg"
            alt="Ekoncepto"
            className="h-7 md:h-8 w-auto brightness-0 invert"
            width={245}
            height={32}
          />
        </a>

        <div className="mt-10 md:mt-16 grid gap-12 lg:grid-cols-[1.45fr_1fr] lg:items-end">
          <div>
            <p className="ek-enter mb-5 text-sm font-semibold">Especialistas em Shopee</p>
            <h1 className="ek-title ek-enter [animation-delay:80ms] text-5xl sm:text-6xl lg:text-7xl">
              Venda mais na Shopee, <span className="ek-marca">com método</span> e não com sorte.
            </h1>
            <p className="ek-enter [animation-delay:180ms] mt-6 max-w-xl text-lg md:text-xl leading-relaxed">
              Cuidamos de anúncios, Shopee Ads, preço e promoções junto com o seu time. E não
              paramos na Shopee.
            </p>

            <div className="ek-enter [animation-delay:240ms] mt-7">
              <p className="mb-3 text-sm font-semibold">Aceleramos vendas nos três maiores canais</p>
              <ul className="inline-flex flex-wrap items-center gap-x-7 gap-y-4 rounded-lg bg-white px-5 py-4">
                {canais.map(canal => (
                  <li key={canal.alt}>
                    <img src={canal.src} alt={canal.alt} className="h-6 md:h-8 w-auto" />
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="ek-enter [animation-delay:280ms] rounded-lg border-t-8 border-[#FFD23F] bg-white p-6 md:p-8 text-gray-900 shadow-2xl">
            <h2 className="text-xl font-bold mb-4">Diagnóstico gratuito</h2>
            <ul className="mb-7 divide-y divide-gray-200 text-gray-700">
              {entregas.map(entrega => (
                <li key={entrega} className="py-3">
                  {entrega}
                </li>
              ))}
            </ul>
            <a
              href={whatsappLink('shopee-hero')}
              target="_blank"
              rel="noopener noreferrer"
              className="ek-btn w-full text-lg text-center"
            >
              Quero meu diagnóstico Shopee
            </a>
            <p className="mt-3 text-center text-sm text-gray-500">
              Para quem fatura acima de R$ 10 mil por mês · Resposta em 1 dia útil
            </p>
          </div>
        </div>

      </div>

      <div className="mt-14 md:mt-20 bg-[#1c110d]">
        <dl className="container mx-auto grid divide-y divide-white/15 px-5 sm:px-6 py-3 md:flex md:flex-wrap md:justify-between md:gap-x-10 md:gap-y-8 md:divide-y-0 md:py-9">
          {stats.map(stat => (
            <div
              key={stat.label}
              className="grid grid-cols-[10.5rem_1fr] items-center gap-4 py-4 md:flex md:flex-col-reverse md:items-start md:justify-end md:gap-0 md:py-0"
            >
              <dt className="order-2 text-base md:order-none md:text-sm">{stat.label}</dt>
              <dd className="ek-title tabular-nums whitespace-nowrap text-4xl md:text-5xl text-[#FFD23F]">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default HeroShopee;
