import { services, whatsappLink } from '@/config/site';
import { ArrowRight } from 'lucide-react';

export const Services = () => (
  <section id="servicos" className="py-16 md:py-24 bg-[#f2f1ec]">
    <div className="container mx-auto px-5 sm:px-6">
      <div className="max-w-3xl mb-12">
        <h2 className="ek-title text-4xl md:text-5xl text-gray-900 mb-4">
          Soluções completas para cada etapa do seu negócio
        </h2>
        <p className="text-lg text-gray-600">Da entrada em novos marketplaces à expansão nacional.</p>
      </div>

      <div className="grid gap-px bg-gray-300 border border-gray-300 lg:grid-cols-3">
        {services.map(service => (
          <article key={service.id} className="flex flex-col bg-white p-7 md:p-8">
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
              className="mt-auto inline-flex items-center gap-2 font-bold text-gray-900 underline decoration-[#0fea81] decoration-4 underline-offset-8"
              href={whatsappLink(`services-${service.id}`)}
              target="_blank"
              rel="noopener noreferrer"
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

export default Services;
