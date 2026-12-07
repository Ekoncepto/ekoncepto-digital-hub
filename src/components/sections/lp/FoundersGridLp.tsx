import { founders } from '@/config/founders';

// Retratos em alta para esta seção. O de Victor só existe em 400px,
// por isso os dois são exibidos em no máximo 200px (nítidos em tela retina).
const retratos: Record<string, string> = {
  'Victor Amorim': '/images/founder-victor.webp',
  'Lucas Reina': '/images/founder-lucas.webp',
};

export const FoundersGridLp = () => (
  <div data-testid="founders-section">
    <div className="max-w-2xl mb-12">
      <h2 className="ek-title text-4xl md:text-5xl text-gray-900 mb-4">Quem fundou a Ekoncepto</h2>
      <p className="text-lg text-gray-600">
        No dia a dia, os projetos são conduzidos pela nossa equipe, com o método criado pelos
        fundadores.
      </p>
    </div>

    <div className="grid gap-12 lg:grid-cols-2">
      {founders.map(founder => {
        const [resumo, ...resto] = founder.bio.split('\n').map(p => p.trim());
        return (
          <article
            key={founder.name}
            className="flex flex-col gap-6 border-t border-gray-300 pt-8 sm:flex-row"
          >
            <img
              src={retratos[founder.name] ?? founder.image}
              alt={founder.name}
              width={200}
              height={200}
              loading="lazy"
              className="size-[200px] shrink-0 rounded-md object-cover"
            />
            <div>
              <h3 className="text-2xl font-bold text-gray-900">{founder.name}</h3>
              <p className="text-sm font-semibold text-gray-500">
                {founder.title.replace(`${founder.name}, `, '')}
              </p>
              <p className="mt-3 text-gray-700">{resumo}</p>
              <details className="mt-3 text-gray-700">
                <summary className="cursor-pointer font-semibold text-gray-900">
                  Ver trajetória
                </summary>
                {resto.map(paragrafo => (
                  <p key={paragrafo} className="mt-3">
                    {paragrafo}
                  </p>
                ))}
              </details>
              <p className="mt-4 flex gap-5 text-sm font-semibold text-gray-900">
                <a href={founder.linkedin} target="_blank" rel="noopener noreferrer" className="underline">
                  LinkedIn
                </a>
                <a href={founder.instagram} target="_blank" rel="noopener noreferrer" className="underline">
                  Instagram
                </a>
              </p>
            </div>
          </article>
        );
      })}
    </div>
  </div>
);

export default FoundersGridLp;
