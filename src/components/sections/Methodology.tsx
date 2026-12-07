const pillars = [
  {
    id: 'visibilidade',
    title: 'Visibilidade (Algoritmo)',
    description:
      'Fazemos seus produtos serem encontrados. Usamos tecnologia para entender o que os clientes buscam e posicionamos seus anúncios na frente da concorrência.',
    items: [
      'Tecnologia Proprietária: Nosso "Scraper" analisa o mercado em tempo real, identificando palavras-chave, concorrentes e oportunidades.',
      'Otimização Orgânica (SEO): Ajustamos seus anúncios para que o algoritmo dos marketplaces trabalhe a seu favor.',
      'Gestão de Mídia Paga (ADS): Nosso time é certificado pelo Mercado Livre para otimizar seu investimento e maximizar o retorno.',
    ],
  },
  {
    id: 'conversao',
    title: 'Conversão (Compra)',
    description:
      'Depois de ser visto, seu anúncio precisa convencer. Criamos uma experiência de compra irresistível que transforma cliques em vendas.',
    items: [
      'Conteúdo de Alta Performance: Criamos títulos, descrições e imagens que quebram objeções e destacam os benefícios do seu produto.',
      'Precificação Inteligente: Analisamos a concorrência para garantir que seu preço seja competitivo e lucrativo.',
      'Criação de Ofertas Atrativas: Ajudamos a montar kits e promoções que aumentam o ticket médio e a taxa de conversão.',
    ],
  },
];

export const Methodology = () => (
  <section id="metodologia" className="py-16 md:py-24 bg-white">
    <div className="container mx-auto px-5 sm:px-6">
      <div className="max-w-3xl mb-12">
        <h2 className="ek-title text-4xl md:text-5xl text-gray-900 mb-4">
          Nossa Fórmula: <span className="text-primary">Visibilidade + Conversão = Vendas</span>
        </h2>
        <p className="text-lg text-gray-600">
          Dividimos o trabalho em duas frentes: ser encontrado e convencer quem encontrou.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
        {pillars.map(pillar => (
          <div key={pillar.id} className="border-t-2 border-gray-900 pt-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-3">{pillar.title}</h3>
            <p className="text-gray-600 mb-6">{pillar.description}</p>
            <ul className="divide-y divide-gray-200">
              {pillar.items.map(item => {
                const [nome, ...resto] = item.split(': ');
                return (
                  <li key={nome} className="py-4 text-gray-600">
                    <strong className="block text-gray-900">{nome}</strong>
                    {resto.join(': ')}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);
