import { businessInfo, whatsappLink } from '@/config/site';
import { FoundersGridLp } from '@/components/sections/lp/FoundersGridLp';

const features = [
  'Equipe certificada pelos principais marketplaces',
  'Metodologia própria e validada',
  'Suporte dedicado e consultoria personalizada',
  'Relatórios semanais de desempenho',
];

export const AboutLp = () => (
  <section id="about" className="py-16 md:py-24 bg-[#f2f1ec]">
    <div className="container mx-auto px-5 sm:px-6">
      <FoundersGridLp />

      <div className="mt-16 grid gap-10 border-t-2 border-gray-900 pt-10 lg:grid-cols-2 lg:gap-20">
        <div>
          <h3 className="ek-title text-3xl md:text-4xl text-gray-900 mb-4">
            Por que escolher a Ekoncepto?
          </h3>
          <p className="text-gray-600 leading-relaxed mb-8">{businessInfo.about}</p>
          <a
            href={whatsappLink('contact')}
            target="_blank"
            rel="noopener noreferrer"
            className="ek-btn"
          >
            Fale com um especialista
          </a>
        </div>
        <ul className="divide-y divide-gray-300">
          {features.map(feature => (
            <li key={feature} className="py-4 text-lg text-gray-900">
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default AboutLp;
