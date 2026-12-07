const steps = [
  {
    number: 1,
    title: 'Onboarding e Diagnóstico',
    description:
      'Entendemos a fundo seu negócio, produtos e metas para um início de projeto alinhado e eficaz.',
  },
  {
    number: 2,
    title: 'Análise de Mercado',
    description:
      'Mapeamos concorrentes, preços e palavras-chave para identificar as melhores oportunidades para seus produtos.',
  },
  {
    number: 3,
    title: 'Criação e Otimização',
    description:
      'Executamos a estratégia com conteúdo otimizado para SEO e gerenciamento de ADS para posicionar seus anúncios.',
  },
  {
    number: 4,
    title: 'Reports e Acompanhamento',
    description:
      'Relatórios mensais, reuniões quinzenais e suporte diário via WhatsApp para mantê-lo sempre informado.',
  },
];

export const Process = () => (
  <section id="processo" className="py-16 md:py-24 bg-white">
    <div className="container mx-auto grid gap-10 px-5 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
      <div>
        <p className="text-sm font-semibold text-primary mb-3">Nosso Processo</p>
        <h2 className="ek-title text-4xl md:text-5xl text-gray-900 mb-4">
          Como trabalhamos, em 4 passos
        </h2>
        <p className="text-lg text-gray-600">
          Transparência no andamento e resultados que dá para medir.
        </p>
      </div>

      <ol className="border-t-2 border-gray-900">
        {steps.map(step => (
          <li key={step.number} className="flex gap-6 border-b border-gray-200 py-6">
            <span className="ek-title text-4xl text-primary">{step.number}</span>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);
