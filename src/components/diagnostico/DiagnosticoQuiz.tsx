/**
 * Quiz de diagnóstico — núcleo da página /diagnostico.
 *
 * Fluxo:
 *  1) Perguntas de escolha (1 por tela, com barra de progresso, auto-avanço
 *     ao clicar, botão voltar). Perguntas multi-choice têm botão "Continuar".
 *     Perguntas de follow-up aparecem conforme as dores marcadas (showIf).
 *  2) Tela de contato (ContactForm) com nome + WhatsApp + email claros.
 *  3) Tela de sucesso -> botão WhatsApp com mensagem personalizada.
 *
 * Melhorias vs. quiz de referência (Efeito Vendas):
 *  - Opções como cards grandes (melhor mobile que radio buttons).
 *  - Canais em multi-select com logos dos marketplaces.
 *  - Botão "voltar" para editar resposta anterior.
 *  - Campos de contato separados e claros (não um campo "contato" só).
 */
import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Clock, ClipboardCheck, MessageCircle, Sparkles, AlertCircle, TrendingUp, GraduationCap, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import {
  QUIZ_QUESTIONS,
  getActiveQuestions,
  multiLabel,
  QUIZ_VALUE_LABELS,
  type QuizQuestion,
} from '@/config/diagnostico-quiz';
import { buildDiagnosticInsight, isShopeeLead, type DiagnosticInsight } from '@/config/site';
import { useDiagnosticoLead } from './useDiagnosticoLead';
import ContactForm from './ContactForm';

type Phase = 'answering' | 'contact' | 'submitting' | 'done' | 'disqualified';

export default function DiagnosticoQuiz() {
  const { answers, setAnswer, setAllAnswers, submitLead, source } = useDiagnosticoLead();
  const [step, setStep] = useState(0);
  const [phase, setPhase] = useState<Phase>('answering');
  const [whatsappUrl, setWhatsappUrl] = useState('');

  // Seleções locais da pergunta multi-choice atual (antes de "Continuar").
  const [multiSelected, setMultiSelected] = useState<string[]>([]);

  // Perguntas visíveis dado o estado atual (branching por dor via showIf).
  const activeQuestions = useMemo(() => getActiveQuestions(answers), [answers]);
  const question: QuizQuestion | undefined = activeQuestions[step];
  const total = activeQuestions.length;

  // Reseta seleções locais ao trocar de pergunta multi.
  useEffect(() => {
    if (question?.type === 'multi-choice' && answers[question.id]) {
      setMultiSelected(answers[question.id].split(',').filter(Boolean));
    } else {
      setMultiSelected([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [question?.id]);

  // Progresso: perguntas ativas + 1 tela de contato. 'done' conta como 100%.
  const progress =
    phase === 'done'
      ? 100
      : phase === 'contact' || phase === 'submitting'
        ? Math.round((total / (total + 1)) * 100)
        : Math.round((step / (total + 1)) * 100);

  /**
   * Ao responder a pergunta de índice `idx` (na lista ATIVA), remove as
   * respostas de todas as perguntas posteriores (lista completa) — evita
   * detalhes órfãos quando o usuário volta e muda a dor, por exemplo.
   */
  function purgeAfterAnswers(q: QuizQuestion, current: Record<string, string>) {
    const idxFull = QUIZ_QUESTIONS.findIndex((x) => x.id === q.id);
    const next: Record<string, string> = { ...current };
    QUIZ_QUESTIONS.slice(idxFull + 1).forEach((x) => delete next[x.id]);
    return next;
  }

  function handleSelectOption(value: string) {
    if (!question) return;
    const merged = purgeAfterAnswers(question, { ...answers, [question.id]: value });
    // GATE DE QUALIFICAÇÃO (declarativo no config): ex. "Ainda não vendo
    // online" nos canais. Exceção: quem fatura 50k+/mês é isento
    // (disqualifyExemptIf) e segue pro fluxo de expansão de canais.
    if (
      question.disqualifyValues?.includes(value) &&
      !question.disqualifyExemptIf?.(merged)
    ) {
      setTimeout(() => disqualify(merged), 220);
      return;
    }
    // Aplica tudo de uma vez (inclui remoção de detalhes órfãos).
    setAllAnswers(merged);
    // pequena pausa para o usuário ver o feedback visual do card
    setTimeout(() => goNext(merged), 220);
  }

  /** Toggle de opção em pergunta multi-choice (respeita maxSelect/exclusive). */
  function toggleMulti(value: string) {
    if (!question?.options) return;
    const opt = question.options.find((o) => o.value === value);
    setMultiSelected((prev) => {
      if (prev.includes(value)) return prev.filter((v) => v !== value);
      if (opt?.exclusive) return [value]; // exclusiva desmarca as outras
      const base = prev.filter((v) => !question.options?.find((o) => o.value === v)?.exclusive);
      const max = question.maxSelect ?? Infinity;
      if (base.length >= max) return base; // limite atingido
      return [...base, value];
    });
  }

  function handleMultiContinue() {
    if (!question || multiSelected.length === 0) return;
    const value = multiSelected.join(',');
    const merged = purgeAfterAnswers(question, { ...answers, [question.id]: value });
    if (
      question.disqualifyValues?.some((v) => multiSelected.includes(v)) &&
      !question.disqualifyExemptIf?.(merged)
    ) {
      setTimeout(() => disqualify(merged), 220);
      return;
    }
    setAllAnswers(merged);
    setTimeout(() => goNext(merged), 150);
  }

  async function disqualify(finalAnswers: Record<string, string>) {
    setPhase('disqualified');
    // Salva marcado como descartado (sem disparar conversões).
    await submitLead(finalAnswers, { disqualified: true });
  }

  function goNext(nextAnswers?: Record<string, string>) {
    // Usa as respostas ATUALIZADAS (passadas por quem acabou de responder):
    // perguntas condicionais (follow-ups de dor, canal-offline) entram na
    // lista só depois do re-render — com a lista do render anterior o quiz
    // pularia direto pro contato.
    const qs = getActiveQuestions(nextAnswers ?? answers);
    if (step < qs.length - 1) {
      setStep((s) => s + 1);
    } else {
      // acabaram as perguntas -> vai pro formulário de contato
      setPhase('contact');
    }
  }

  function goBack() {
    if (phase === 'contact') {
      // volta pra última pergunta
      setPhase('answering');
      setStep(activeQuestions.length - 1);
      return;
    }
    if (step === 0) return;
    setStep((s) => s - 1);
  }

  async function handleContactSubmit(values: Record<string, string>) {
    // mescla os campos de contato com as respostas do quiz
    Object.entries(values).forEach(([k, v]) => setAnswer(k, v));
    setPhase('submitting');
    const merged = { ...answers, ...values };
    const result = await submitLead(merged);
    setWhatsappUrl(result.whatsappUrl);
    setPhase('done');
  }

  // ---------------- UI ----------------

  if (phase === 'disqualified') {
    return <NotFitScreen />;
  }

  if (phase === 'done') {
    // Leads da /shopee: sem diagnóstico genérico — informa que um consultor
    // entrará em contato e deixa o WhatsApp como atalho pro diagnóstico
    // completo. Demais origens seguem com o mini-diagnóstico na tela.
    return isShopeeLead(source) ? (
      <SuccessScreenConsultant whatsappUrl={whatsappUrl} answers={answers} />
    ) : (
      <SuccessScreen whatsappUrl={whatsappUrl} answers={answers} />
    );
  }

  const showContact = phase === 'contact' || phase === 'submitting';
  if (!question) return null;

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Barra de progresso */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2 text-sm text-muted-foreground">
          <span>
            {showContact
              ? 'Quase lá!'
              : `Pergunta ${step + 1} de ${total}`}
          </span>
          <span>{progress}%</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {showContact ? (
        // ----- Tela de contato -----
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2">
            Pra onde mando seu diagnóstico?
          </h2>
          <p className="text-muted-foreground mb-8">
            Pronto! Agora é só deixar seu contato pra receber o plano personalizado.
          </p>
          <ContactForm
            initial={{
              nome: answers.nome ?? '',
              empresa: answers.empresa ?? '',
              whatsapp: answers.whatsapp ?? '',
              email: answers.email ?? '',
            }}
            onSubmit={handleContactSubmit}
            submitting={phase === 'submitting'}
          />
        </div>
      ) : (
        // ----- Pergunta de escolha -----
        <AnimatePresence mode="wait">
          <motion.div
            key={question.id}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2">
              {question.question}
            </h2>
            {question.subtitle && (
              <p className="text-muted-foreground mb-8">{question.subtitle}</p>
            )}

            <div className="grid gap-3">
              {question.options?.map((opt) => {
                const selected =
                  question.type === 'multi-choice'
                    ? multiSelected.includes(opt.value)
                    : answers[question.id] === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() =>
                      question.type === 'multi-choice'
                        ? toggleMulti(opt.value)
                        : handleSelectOption(opt.value)
                    }
                    className={cn(
                      'group flex items-center gap-4 w-full text-left p-4 rounded-xl border-2 transition-all',
                      'hover:border-primary hover:bg-accent',
                      selected
                        ? 'border-primary bg-accent'
                        : 'border-border bg-background'
                    )}
                  >
                    {opt.icon ? (
                      // Logo do marketplace em container neutro
                      <span className="shrink-0 w-10 h-10 rounded-lg bg-background border border-border flex items-center justify-center overflow-hidden">
                        <img
                          src={opt.icon}
                          alt=""
                          className="w-full h-full object-contain p-1.5"
                          loading="lazy"
                        />
                      </span>
                    ) : (
                      opt.emoji && (
                        <span className="text-2xl shrink-0" aria-hidden>
                          {opt.emoji}
                        </span>
                      )
                    )}
                    <span className="font-medium flex-1">{opt.label}</span>
                    <span
                      className={cn(
                        'shrink-0 w-5 h-5 border-2 flex items-center justify-center transition-colors',
                        question.type === 'multi-choice' ? 'rounded-md' : 'rounded-full',
                        selected
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'border-muted-foreground/30 text-transparent group-hover:border-primary'
                      )}
                    >
                      <Check className="w-3 h-3" strokeWidth={3} />
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Confirmação de multi-choice */}
            {question.type === 'multi-choice' && (
              <div className="mt-4">
                {question.maxSelect && multiSelected.length > 0 && (
                  <p className="text-xs text-muted-foreground mb-2 text-right">
                    {multiSelected.length} de {question.maxSelect} selecionados
                  </p>
                )}
                <Button
                  size="lg"
                  className="w-full h-12"
                  disabled={multiSelected.length === 0}
                  onClick={handleMultiContinue}
                >
                  Continuar
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      )}

      {/* Botão voltar */}
      {(step > 0 || showContact) && (
        <button
          type="button"
          onClick={goBack}
          className="mt-6 inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          Voltar
        </button>
      )}

      <input type="hidden" name="source" value={source} />
    </div>
  );
}

function NotFitScreen() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-xl mx-auto text-center"
    >
      <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-6">
        <GraduationCap className="w-8 h-8" />
      </div>
      <h2 className="text-3xl font-bold tracking-tight mb-3">
        Nosso diagnóstico é para quem vende produtos físicos e fatura acima de R$ 10 mil por mês
      </h2>
      <p className="text-muted-foreground mb-8 leading-relaxed">
        No seu momento, o diagnóstico de operação não se aplica. Mas temos o
        caminho certo pra você:
      </p>

      <div className="rounded-xl border border-border bg-muted/30 p-6 mb-8 text-left space-y-4">
        <div className="flex gap-3">
          <BookOpen className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-sm">Guias gratuitos de marketplace</p>
            <p className="text-sm text-muted-foreground">
              Conteúdos práticos pra dar os primeiros passos da forma certa.
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <GraduationCap className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-sm">Em breve: cursos pra começar do zero</p>
            <p className="text-sm text-muted-foreground">
              Estamos preparando cursos dedicados a quem está começando. Vale a pena
              dominar o básico enquanto isso.
            </p>
          </div>
        </div>
      </div>

      <Button asChild size="lg" className="w-full h-14 text-base">
        <a href="/landing">
          <BookOpen className="w-5 h-5 mr-2" />
          Ver guias gratuitos
        </a>
      </Button>
      <p className="text-xs text-muted-foreground mt-4">
        Grátis · Conteúdo prático · Sem cadastro
      </p>
    </motion.div>
  );
}

function SuccessScreen({
  whatsappUrl,
  answers,
}: {
  whatsappUrl: string;
  answers: Record<string, string>;
}) {
  const nome = answers.nome?.trim();
  const insights = buildDiagnosticInsight(answers);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-2xl mx-auto"
    >
      {/* Cabeçalho */}
      <div className="text-center mb-8">
        <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-6">
          <Check className="w-8 h-8" strokeWidth={3} />
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
          {nome ? `${nome}, aqui está seu diagnóstico` : 'Aqui está seu diagnóstico'}
        </h2>
        <p className="text-muted-foreground">
          Com base nas suas respostas, identificamos os seguintes pontos:
        </p>
      </div>

      {/* Insights (mini-diagnóstico personalizado) */}
      <div className="space-y-3 mb-8">
        {insights.map((insight, idx) => (
          <InsightCard key={idx} insight={insight} index={idx} />
        ))}
      </div>

      {/* Resumo das respostas (colapsável visual) */}
      <div className="rounded-lg bg-muted/50 p-4 mb-8">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
          Seu perfil
        </p>
        <div className="flex flex-wrap gap-2">
          {(['marketplace', 'faturamento', 'categoria', 'dor'] as const).map((key) => {
            const value = answers[key];
            if (!value) return null;
            const label =
              key === 'faturamento'
                ? QUIZ_VALUE_LABELS.faturamento[value] ?? value
                : multiLabel(key, value);
            return (
              <span
                key={key}
                className="inline-flex items-center rounded-full bg-background border border-border px-3 py-1 text-xs font-medium"
              >
                {label}
              </span>
            );
          })}
        </div>
      </div>

      {/* CTA WhatsApp */}
      <div className="text-center">
        <p className="text-muted-foreground mb-4">
          Quer o diagnóstico completo com plano de ação? Fale com um especialista —
          o resumo já chega preenchido no WhatsApp.
        </p>
        <Button asChild size="lg" variant="hero" className="w-full sm:w-auto h-14 px-8 text-base">
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            <MessageCircle className="w-5 h-5 mr-2" />
            Quero o diagnóstico completo
          </a>
        </Button>
        <p className="text-xs text-muted-foreground mt-4">
          Grátis · Sem compromisso · Resposta em minutos
        </p>
      </div>
    </motion.div>
  );
}

/**
 * Tela de sucesso do fluxo /shopee (leads com source shopee-*).
 *
 * Não exibe o mini-diagnóstico genérico. O CTA de WhatsApp vem PRIMEIRO
 * e em destaque máximo ("Não quer esperar? Fale com um consultor agora")
 * — quem quer, chama na hora. A promessa do contato do consultor fica
 * logo abaixo como segurança, pra quem prefere esperar.
 */
function SuccessScreenConsultant({
  whatsappUrl,
  answers,
}: {
  whatsappUrl: string;
  answers: Record<string, string>;
}) {
  const nome = answers.nome?.trim();

  const steps = [
    {
      icon: Clock,
      titulo: 'Analisamos suas respostas',
      descricao: 'Nosso time revisa o perfil da sua operação com atenção.',
    },
    {
      icon: MessageCircle,
      titulo: 'Um consultor te chama no WhatsApp',
      descricao:
        'Entramos em contato pelo WhatsApp que você informou, em até 1 dia útil.',
    },
    {
      icon: ClipboardCheck,
      titulo: 'Você recebe o diagnóstico completo',
      descricao: 'Plano de ação personalizado para a sua operação.',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-2xl mx-auto"
    >
      {/* Cabeçalho */}
      <div className="text-center mb-6">
        <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-6">
          <Check className="w-8 h-8" strokeWidth={3} />
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
          {nome ? `Recebemos suas respostas, ${nome}!` : 'Recebemos suas respostas!'}
        </h2>
      </div>

      {/* CTA WhatsApp — primeiro e em destaque máximo */}
      <div className="rounded-2xl border-2 border-primary bg-primary/5 p-6 mb-8 text-center shadow-lg">
        <h3 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2">
          Não quer esperar?
        </h3>
        <p className="text-muted-foreground mb-5">
          Fale com um consultor agora — o resumo das suas respostas já chega
          preenchido no WhatsApp.
        </p>
        <Button asChild size="lg" variant="hero" className="w-full h-16 px-8 text-lg">
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            <MessageCircle className="w-6 h-6 mr-2" />
            Falar com um consultor agora
          </a>
        </Button>
        <p className="text-xs text-muted-foreground mt-3">
          Grátis · Sem compromisso · Resposta em minutos
        </p>
      </div>

      {/* Contato do consultor — segurança pra quem prefere esperar */}
      <div>
        <p className="text-sm text-muted-foreground text-center mb-3">
          Prefere esperar? Um dos nossos consultores entrará em contato com você
          para apresentar o diagnóstico completo:
        </p>
        <div className="rounded-xl border border-border bg-background divide-y divide-border">
          {steps.map((step, idx) => (
            <div key={step.titulo} className="flex gap-4 p-4">
              <div className="shrink-0 w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                <step.icon className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-sm sm:text-base">
                  <span className="text-muted-foreground mr-2">{idx + 1}.</span>
                  {step.titulo}
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.descricao}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function InsightCard({
  insight,
  index,
}: {
  insight: DiagnosticInsight;
  index: number;
}) {
  const icon =
    insight.prioridade === 'alta'
      ? AlertCircle
      : insight.prioridade === 'media'
        ? TrendingUp
        : Sparkles;
  const Icon = icon;
  const colorClass =
    insight.prioridade === 'alta'
      ? 'text-red-500 bg-red-500/10'
      : insight.prioridade === 'media'
        ? 'text-amber-500 bg-amber-500/10'
        : 'text-primary bg-primary/10';

  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.15 }}
      className="flex gap-4 p-4 rounded-xl border border-border bg-background"
    >
      <div
        className={cn(
          'shrink-0 w-10 h-10 rounded-full flex items-center justify-center',
          colorClass
        )}
      >
        <Icon className="w-5 h-5" />
      </div>
      <div className="flex-1">
        <h3 className="font-semibold text-sm sm:text-base mb-1">
          {insight.titulo}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {insight.descricao}
        </p>
      </div>
    </motion.div>
  );
}
