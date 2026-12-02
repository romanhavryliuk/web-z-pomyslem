import type { Metadata } from 'next';
import { nav, privacyPolicy } from '@/content/pl';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { PrivacyPolicy } from '@/components/PrivacyPolicy';
import { SITE_LOCALE } from '@/lib/site';

export const metadata: Metadata = {
  title: privacyPolicy.meta.title,
  description: privacyPolicy.meta.description,
  alternates: { canonical: privacyPolicy.path },
  // openGraph сторінки замінює layout-овий повністю, тому спільні поля повторюємо.
  openGraph: {
    type: 'website',
    locale: SITE_LOCALE,
    siteName: nav.logo,
    url: privacyPolicy.path,
    title: privacyPolicy.meta.title,
    description: privacyPolicy.meta.description,
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header />
      <main id="tresc">
        <PrivacyPolicy />
      </main>
      <Footer />
    </>
  );
}
