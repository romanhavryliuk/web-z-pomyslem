import type { NextConfig } from 'next';

const isDev = process.env.NODE_ENV !== 'production';

// CSP без nonce: сторінки статичні (SSG), а nonce вимагає рендеру на кожен запит.
// Тому 'unsafe-inline' для скриптів — Next вставляє інлайн-скрипти гідрації, а ми — JSON-LD.
// Єдиний зовнішній скрипт — Plerdy, і він вантажиться лише після згоди (ConsentBanner).
// Шрифти й картинки свої; форму обробляє власний Server Action.
// У dev React потребує eval, а HMR — WebSocket.
const PLERDY_ORIGIN = 'https://a.plerdy.com';
// Запис сесій Plerdy шле дані через WebSocket (wss://a.plerdy.com/video_save).
const PLERDY_SOCKET = 'wss://a.plerdy.com';

const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' ${PLERDY_ORIGIN}${isDev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self' ${PLERDY_ORIGIN} ${PLERDY_SOCKET}${isDev ? ' ws: wss:' : ''}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ['upgrade-insecure-requests']),
].join('; ');

const SECURITY_HEADERS = [
  { key: 'Content-Security-Policy', value: contentSecurityPolicy },
  // Без preload: його важко відкликати, вмикати лише свідомо після запуску на домені.
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains',
  },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=()',
  },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async headers() {
    return [{ source: '/:path*', headers: SECURITY_HEADERS }];
  },
};

export default nextConfig;
