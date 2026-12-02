import Link from 'next/link';
import { errorPage, notFound } from '@/content/pl';
import css from './NotFound.module.css';

type NotFoundProps = {
  // Передається зі сторінки помилки: тоді показуємо її тексти й кнопку повтору.
  onRetry?: () => void;
};

// Макет «сторінку не показано»: 404 за замовчуванням або неочікувана помилка з onRetry.
export const NotFound = ({ onRetry }: NotFoundProps) => {
  const content = onRetry ? errorPage : notFound;

  return (
    <section className={`container ${css.page}`}>
      <p className={css.code} aria-hidden="true">
        {content.code}
      </p>
      <h1 className={css.title}>{content.title}</h1>
      <p className={css.text}>{content.text}</p>
      <div className={css.actions}>
        {onRetry && (
          <button type="button" onClick={onRetry} className={css.retry}>
            {errorPage.retryLabel}
          </button>
        )}
        <Link href={notFound.homeLink.href} className={css.link}>
          {notFound.homeLink.label}
        </Link>
      </div>
    </section>
  );
};
