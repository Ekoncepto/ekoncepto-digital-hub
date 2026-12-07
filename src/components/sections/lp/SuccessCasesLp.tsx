import { whatsappLink } from '@/config/site';

const cases = [
  {
    sector: 'Material elétrico',
    value: '+R$ 2 milhões/mês',
    description: 'De operação estagnada a esse volume de vendas em apenas 4 meses.',
  },
  {
    sector: 'Equipamentos hospitalares',
    value: '+R$ 152 mil/mês',
    description: 'Do zero a esse volume em 2 meses após o lançamento.',
  },
  {
    sector: 'Magazine',
    value: '+89%',
    description: 'De crescimento no faturamento já no primeiro mês de operação.',
  },
  {
    sector: 'Higiene e beleza animal',
    value: '+239%',
    description: 'Em vendas, com liderança de categoria, em 6 meses de gestão.',
  },
];

const SuccessCasesLp = () => (
  <section id="cases" className="py-16 md:py-24 bg-[#0b1210] text-white">
    <div className="container mx-auto px-5 sm:px-6">
      <div className="max-w-3xl mb-12">
        <h2 className="ek-title text-4xl md:text-5xl mb-4">Resultados de clientes, por setor.</h2>
        <p className="text-lg text-gray-300">Cada número com o ponto de partida e o prazo.</p>
      </div>

      <ul className="border-t border-white/20">
        {cases.map(item => (
          <li
            key={item.sector}
            className="grid gap-2 border-b border-white/20 py-7 md:grid-cols-[1fr_1.7fr_1.2fr] md:items-center md:gap-8"
          >
            <h3 className="text-lg font-semibold">{item.sector}</h3>
            <p className="ek-title whitespace-nowrap text-4xl md:text-3xl lg:text-5xl xl:text-6xl text-[#0fea81]">
              {item.value}
            </p>
            <p className="text-gray-400">
              {item.description}
            </p>
          </li>
        ))}
      </ul>

      <div className="mt-10 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <p className="text-xl font-semibold">Quer entender o que dá para fazer na sua operação?</p>
        <a
          href={whatsappLink('cases')}
          target="_blank"
          rel="noopener noreferrer"
          className="ek-btn"
        >
          Quero meu diagnóstico
        </a>
      </div>
    </div>
  </section>
);

export default SuccessCasesLp;
