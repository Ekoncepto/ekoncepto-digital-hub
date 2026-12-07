import { Button } from '@/components/ui/button';
import { MessageCircle, Phone, Mail, ShieldCheck } from 'lucide-react';
import { contactInfo, whatsappLink } from '@/config/site';

/**
 * LP-only ContactCTA — aspirational close.
 *
 * Copy strategy: the home version is a polite "Pronto para vender mais?".
 * This version reframes the decision as identity ("stop being just another
 * seller"), names what they get (a 90-day plan built by ex-insiders), and
 * removes the friction (free, no commitment, 1-business-day response).
 * Phone/email are surfaced here instead of only in the footer.
 */
export const ContactCTALp = () => {
  const phoneDigits = contactInfo.phone.replace(/[^\d+]/g, '');

  return (
    <section id="contato" className="py-16 md:py-24 bg-[#0b1210] text-white">
      <div className="container text-center max-w-3xl mx-auto px-4">
        <h2 className="ek-title text-4xl md:text-5xl">
          Vamos olhar a sua operação juntos.
        </h2>
        <p className="text-gray-300 text-lg mt-4 max-w-2xl mx-auto">
          Em 30 minutos de diagnóstico, mostramos onde você está perdendo dinheiro e por onde
          começar.
        </p>

        {/* What you get — make the offer concrete. Dark card on dark bg. */}
        <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 mt-8 mb-8 max-w-2xl mx-auto text-left">
          <p className="font-semibold text-white mb-4 text-center text-lg">
            No diagnóstico gratuito, você recebe:
          </p>
          <ul className="space-y-3 text-base text-gray-200">
            <li className="flex items-start gap-3">
              <span className="text-green-500 mt-0.5 font-bold">✓</span>
              Análise da sua operação atual nos marketplaces
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-500 mt-0.5 font-bold">✓</span>
              Mapeamento das 3 maiores oportunidades de faturamento
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-500 mt-0.5 font-bold">✓</span>
              Um plano de ação de 90 dias desenhado por quem já trabalhou dentro das plataformas
            </li>
          </ul>
        </div>

        <a
          className="inline-block"
          href={whatsappLink('contact')}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar com um especialista no WhatsApp"
        >
          <Button
            variant="hero"
            size="lg"
            className="bg-green-500 hover:bg-green-600 text-white text-lg py-6 px-8"
          >
            Quero meu diagnóstico gratuito
            <MessageCircle className="ml-2" />
          </Button>
        </a>

        {/* Risk reversal — kill the "I'll be obligated" objection. */}
        <div className="flex items-center justify-center gap-2 mt-6 text-base text-gray-300">
          <ShieldCheck className="w-5 h-5 text-green-500" />
          <span>Gratuito · Sem compromisso · Resposta em até 1 dia útil</span>
        </div>

        <div className="mb-10" />

        {/* Alternative channels — first time visible above the footer. */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8 border-t border-gray-700">
          <a
            href={`tel:${phoneDigits}`}
            className="inline-flex items-center gap-2 text-gray-300 hover:text-primary transition-colors"
          >
            <Phone className="w-5 h-5" />
            <span className="font-medium">{contactInfo.phone}</span>
          </a>
          <a
            href={`mailto:${contactInfo.email}`}
            className="inline-flex items-center gap-2 text-gray-300 hover:text-primary transition-colors"
          >
            <Mail className="w-5 h-5" />
            <span className="font-medium">{contactInfo.email}</span>
          </a>
        </div>

        <p className="text-sm text-gray-400 mt-4">
          Atendimento: {contactInfo.workingHours}
        </p>
      </div>
    </section>
  );
};

export default ContactCTALp;
