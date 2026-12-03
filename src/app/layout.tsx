import type { Metadata } from 'next';
import { Fraunces, Onest } from 'next/font/google';
import { meta, nav } from '@/content/pl';
import { SITE_LOCALE, SITE_URL } from '@/lib/site';
import { ConsentBanner } from '@/components/ConsentBanner';
import { PlerdyScript } from '@/components/PlerdyScript';
import './globals.css';

// next/font завантажує шрифти під час білду й віддає з нашого домену —
// браузер відвідувача не звертається до Google (питання RODO).
// Кирилиці у видимих текстах немає (сайт польською) — її файли лише конкурували з фото hero.
// Повернути 'cyrillic', коли з'явиться україномовний текст.
const onest = Onest({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-onest',
});

// Варіативний серифний шрифт заголовків. SOFT — «м'якість» засічок (тепліший вигляд).
// Вісь opsz свідомо не підключаємо: вона подвоює вагу файлів (~505 → ~264 КБ),
// а на заголовках різниця ледь помітна.
const fraunces = Fraunces({
  subsets: ['latin', 'latin-ext'],
  axes: ['SOFT'],
  variable: '--font-fraunces',
});

// Курсив — лише для акценту в H1 (2 слова). Окремо й без preload: інакше його файли
// конкурують за мережу з прямим накресленням, від якого залежить LCP (текст H1).
const frauncesItalic = Fraunces({
  subsets: ['latin', 'latin-ext'],
  style: 'italic',
  axes: ['SOFT'],
  variable: '--font-fraunces-italic',
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: meta.title,
  description: meta.description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: SITE_LOCALE,
    url: '/',
    siteName: nav.logo,
    title: meta.title,
    description: meta.description,
  },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="pl"
      className={`${onest.variable} ${fraunces.variable} ${frauncesItalic.variable}`}
    >
      <body>
        <a href="#tresc" className="skip-link">
          {meta.skipLink}
        </a>
        {/* Одразу після skip-link: читач екрана почує плашку до вмісту сторінки. */}
        <ConsentBanner />
        {children}
        <PlerdyScript />
      </body>
    </html>
  );
}
