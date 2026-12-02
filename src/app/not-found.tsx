import type { Metadata } from 'next';
import { notFound } from '@/content/pl';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { NotFound } from '@/components/NotFound';

export const metadata: Metadata = {
  title: notFound.metaTitle,
};

// Власна 404: польською, з шапкою й main#tresc, на який веде skip-link із layout.
export default function NotFoundPage() {
  return (
    <>
      <Header />
      <main id="tresc">
        <NotFound />
      </main>
      <Footer />
    </>
  );
}
