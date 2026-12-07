import { useEffect } from 'react';

const REVEAL = [
  '.ek-site section:not(#hero) h2',
  '#metodologia li',
  '#cases li',
  '#servicos .grid',
  '#dados li',
  '#processo li',
  '#about article',
].join(',');

/**
 * Animações discretas da página inicial: blocos surgem ao entrar na tela e os
 * números do topo contam até o valor final. É um acréscimo: sem JavaScript ou
 * com "reduzir movimento" ligado, tudo aparece normalmente.
 */
export function useEkMotion() {
  useEffect(() => {
    if (!window.matchMedia || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const reveal = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('ek-in');
          reveal.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px' }
    );

    // Só esconde o que ainda está abaixo da tela, para nada piscar.
    const blocos = Array.from(document.querySelectorAll<HTMLElement>(REVEAL)).filter(
      el => el.getBoundingClientRect().top > window.innerHeight
    );
    blocos.forEach(el => {
      el.classList.add('ek-reveal');
      reveal.observe(el);
    });

    const frames = new Set<number>();
    const numeros = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target as HTMLElement;
        numeros.unobserve(el);
        const final = el.textContent ?? '';
        const match = final.match(/^(\D*)(\d+)(.*)$/);
        if (!match) return;
        const [, antes, valor, depois] = match;
        const inicio = performance.now();
        const passo = (agora: number) => {
          const t = Math.min(1, Math.max(0, (agora - inicio) / 1200));
          const atual = Math.round(Number(valor) * (1 - Math.pow(1 - t, 3)));
          el.textContent = t < 1 ? `${antes}${atual}${depois}` : final;
          if (t < 1) frames.add(requestAnimationFrame(passo));
        };
        frames.add(requestAnimationFrame(passo));
      });
    });
    document.querySelectorAll('#hero dd').forEach(el => numeros.observe(el));

    return () => {
      reveal.disconnect();
      numeros.disconnect();
      frames.forEach(cancelAnimationFrame);
      blocos.forEach(el => el.classList.remove('ek-reveal', 'ek-in'));
    };
  }, []);
}
