// Адреса сайту для canonical, Open Graph, sitemap і JSON-LD.
// На Vercel — основний продакшн-домен проєкту (системна змінна, задавати не треба):
// зараз *.vercel.app, а після підключення власного домену — він, без правок у коді.
// Поза Vercel (локальна збірка) — dev-сервер.
const LOCAL_SITE_URL = 'http://localhost:3000';
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE_URL = productionHost
  ? `https://${productionHost}`
  : LOCAL_SITE_URL;

export const SITE_LOCALE = 'pl_PL';

// Файл src/app/opengraph-image.png; підпис — у opengraph-image.alt.txt поруч.
export const OG_IMAGE = {
  url: '/opengraph-image.png',
  width: 1200,
  height: 630,
} as const;
