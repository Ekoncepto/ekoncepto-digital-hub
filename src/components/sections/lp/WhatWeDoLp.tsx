import { whatsappLink } from '@/config/site';

const frentes = [
  {
    titulo: 'Anúncios e conteúdo',
    texto: 'Títulos, descrições e imagens feitos para o produto ser encontrado e convencer.',
  },
  {
    titulo: 'Mídia paga',
    texto: 'Gestão de Ads para o investimento ir aos produtos que dão retorno.',
  },
  {
    titulo: 'Preço e ofertas',
    texto: 'Precificação competitiva e com margem, kits e promoções que aumentam o ticket.',
  },
  {
    titulo: 'Operação',
    texto: 'Abertura de contas, cadastro de produtos, logística e treinamento do time.',
  },
  {
    titulo: 'Dados de mercado',
    texto: 'Tecnologia própria que acompanha concorrentes, palavras-chave e oportunidades.',
  },
];

/** Explica em linguagem direta o que a consultoria faz. */
export const WhatWeDoLp = () => (
  <section id="metodologia" className="py-20 md:py-28 bg-white">
    <div className="container mx-auto grid gap-12 px-5 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <h2 className="ek-title text-4xl md:text-5xl text-gray-900 mb-5">
          Cuidamos da sua venda em marketplaces, de ponta a ponta.
        </h2>
        <p className="text-lg text-gray-600 mb-8">
          Para marcas e indústrias que querem começar a vender no Mercado Livre, Amazon e Shopee,
          ou que já vendem e querem escalar.
        </p>
        <a href={whatsappLink('contact')} target="_blank" rel="noopener noreferrer" className="ek-btn">
          Quero entender o meu caso
        </a>
      </div>

      <ul className="border-t-2 border-gray-900">
        {frentes.map(frente => (
          <li
            key={frente.titulo}
            className="grid gap-2 border-b border-gray-200 py-7 sm:grid-cols-[14rem_1fr] sm:gap-8"
          >
            <h3 className="text-xl font-bold text-gray-900">{frente.titulo}</h3>
            <p className="text-lg text-gray-600">{frente.texto}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default WhatWeDoLp;
