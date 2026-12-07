/**
 * Atribuição de origem do lead (UTM + IDs de clique do Google Ads).
 *
 * Por que existe: a maioria das pessoas chega numa página (home, /shopee,
 * /landing/...) e só depois clica para /diagnostico. Os parâmetros da URL
 * de entrada (utm_*, gclid) se perdem nesse clique. Este módulo guarda
 * esses parâmetros no localStorage na PRIMEIRA página e o formulário lê
 * de lá na hora do envio.
 *
 * Como usar:
 *  - Chamar `captureAttribution()` em TODAS as páginas (ver Layout.astro).
 *  - Chamar `readAttribution()` no envio do lead (useDiagnosticoLead.ts).
 *
 * Regra: guarda o último toque que trouxe algum parâmetro (last non-direct
 * touch), com validade de 90 dias, igual à janela padrão do Google Ads.
 * Uma visita sem parâmetros (direta) não apaga o que já estava salvo.
 */

const STORAGE_KEY = 'ekon_attribution_v1';
const TTL_MS = 90 * 24 * 60 * 60 * 1000;

const TRACKED_PARAMS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'gclid',
  'gbraid',
  'wbraid',
  'fbclid',
] as const;

export type Attribution = Partial<Record<(typeof TRACKED_PARAMS)[number], string>> & {
  landing_page?: string;
  first_referrer?: string;
  captured_at?: string;
};

type Stored = Attribution & { _expires?: number };

export function captureAttribution(): void {
  if (typeof window === 'undefined') return;
  try {
    const params = new URLSearchParams(window.location.search);
    const found: Attribution = {};
    for (const key of TRACKED_PARAMS) {
      const v = params.get(key);
      if (v) found[key] = v.slice(0, 200);
    }

    const existing = readStored();

    // Sem parâmetro nenhum nesta visita: só registra a primeira página e o
    // referrer se ainda não houver nada salvo (visita orgânica/direta).
    if (Object.keys(found).length === 0) {
      if (existing) return;
      save({
        landing_page: window.location.pathname,
        first_referrer: document.referrer || '',
        captured_at: new Date().toISOString(),
      });
      return;
    }

    save({
      ...found,
      landing_page: window.location.pathname,
      first_referrer: document.referrer || '',
      captured_at: new Date().toISOString(),
    });
  } catch {
    /* localStorage indisponível (modo privado etc.) — ignora */
  }
}

export function readAttribution(): Attribution {
  if (typeof window === 'undefined') return {};
  const stored = readStored();
  if (!stored) return {};
  const { _expires, ...rest } = stored;
  return rest;
}

function readStored(): Stored | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Stored;
    if (!parsed._expires || parsed._expires < Date.now()) {
      window.localStorage.removeItem(STORAGE_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function save(data: Attribution): void {
  const payload: Stored = { ...data, _expires: Date.now() + TTL_MS };
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
}
