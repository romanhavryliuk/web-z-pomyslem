'use client';

import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { NotFound } from '@/components/NotFound';

type ErrorPageProps = {
  error: unknown;
  retry: () => void;
};

// Польська сторінка неочікуваної помилки замість стандартної англійської від Next.
// error не показуємо: у продакшені Next усе одно ховає деталі, а людині вони ні до чого.
export default function ErrorPage({ retry }: ErrorPageProps) {
  return (
    <>
      <Header />
      <main id="tresc">
        <NotFound onRetry={retry} />
      </main>
      <Footer />
    </>
  );
}
