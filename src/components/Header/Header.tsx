import { Button } from '@/components/Button';
import { Logo } from '@/components/Logo';
import { SiteNav } from '@/components/SiteNav';
import { nav } from '@/content/pl';
import css from './Header.module.css';

// Шапка лишається серверною; клієнтський лише SiteNav (стан бургер-меню).
// CTA видно з 1440: після першого екрана заявку інакше можна лишити лише через бульбашку.
export const Header = () => {
  return (
    <header className={css.header}>
      <div className={`container ${css.inner}`}>
        <Logo />
        <SiteNav />
        <Button href={nav.cta.href} size="sm" className={css.cta}>
          {nav.cta.label}
        </Button>
      </div>
    </header>
  );
};
