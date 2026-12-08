import { ArrowRight } from 'lucide-react';
import { whatsappLink } from '@/config/site';

const services = [
  {
    id: 'diagnostico',
    name: 'Diagnóstico Shopee',
    description:
      'Análise completa da sua conta, anúncios e concorrência na Shopee. Plano de ação de 90 dias.',
    cta: 'Quero o diagnóstico',
    source: 'shopee-services-diagnostico',
    features: [
      'Auditoria de anúncios e catálogo',
      'Análise da concorrência direta',
      'Mapeamento de oportunidades de preço',
      'Plano de ação para 30/60/90 dias',
    ],
  },
  {
    id: 'ads',
    name: 'Otimização + Shopee Ads',
    description:
      'Anúncios que ranqueiam no buscador da Shopee + gestão de Shopee Ads para reduzir seu CAC.',
    cta: 'Quero otimizar',
    source: 'shopee-services-ads',
    features: [
      'SEO de anúncios para o buscador Shopee',
      'Gestão de campanhas pagas (Shopee Ads)',
      'Otimização de títulos, imagens e fichas',
      'Ajustes de precificação e margem',
    ],
  },
  {
    id: 'escala',
    name: 'Escala com Promoções',
    description:
      'Estratégia de cupons, flash sales e campanhas para escalar vendas sem queimar margem.',
    cta: 'Quero escalar',
    source: 'shopee-services-escala',
    features: [
      'Estratégia de cupons e cashback',
      'Calendarização de flash sales',
      'Campanhas sazonais e datas comemorativas',
      'Gestão de avaliações e reputação',
    ],
  },
];

const ServicesShopee = () => (
  <section id="servicos" className="py-16 md:py-24 bg-[#fff4f0]">
    <div className="container mx-auto px-5 sm:px-6">
      <div className="max-w-3xl mb-12">
        <h2 className="ek-title text-4xl md:text-5xl text-gray-900 mb-4">
          Como ajudamos você a vender mais na Shopee
        </h2>
        <p className="text-lg text-gray-600">Do diagnóstico à escala, um plano para cada fase.</p>
      </div>

      <div className="grid gap-px border border-[#f3c9bd] bg-[#f3c9bd] lg:grid-cols-3">
        {services.map(service => (
          <article key={service.id} className="flex flex-col border-t-4 border-[#EE4D2D] bg-white p-7 md:p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.name}</h3>
            <p className="text-gray-600 mb-6">{service.description}</p>
            <ul className="mb-8 divide-y divide-gray-200 border-y border-gray-200">
              {service.features.map(feature => (
                <li key={feature} className="py-3 text-gray-800">
                  {feature}
                </li>
              ))}
            </ul>
            <a
              href={whatsappLink(service.source)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto inline-flex items-center gap-2 font-bold text-gray-900 underline decoration-[#EE4D2D] decoration-4 underline-offset-8"
            >
              {service.cta}
              <ArrowRight className="size-4" />
            </a>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesShopee;
