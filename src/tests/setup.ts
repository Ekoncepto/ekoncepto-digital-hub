import '@testing-library/jest-dom';

const mockIntersectionObserver = vi.fn(() => ({
  observe: vi.fn(),
  unobserve: vi.fn(),
  disconnect: vi.fn(),
  takeRecords: vi.fn(() => []),
  root: null,
  rootMargin: '',
  thresholds: [],
}));

vi.stubGlobal('IntersectionObserver', mockIntersectionObserver);

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(), // Deprecated
    removeListener: vi.fn(), // Deprecated
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

const mockResizeObserver = vi.fn(() => ({
  observe: vi.fn(),
  unobserve: vi.fn(),
  disconnect: vi.fn(),
}));

vi.stubGlobal('ResizeObserver', mockResizeObserver);

// NUNCA enviar dados reais durante os testes: o .env local aponta para a
// planilha de produção. Zera o webhook e bloqueia qualquer chamada de rede.
vi.stubEnv('VITE_GOOGLE_SHEETS_WEBHOOK_URL', '');
vi.stubGlobal(
  'fetch',
  vi.fn(() => Promise.resolve(new Response('ok')))
);
