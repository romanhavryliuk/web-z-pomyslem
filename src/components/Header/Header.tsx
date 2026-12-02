import { Logo } from '@/components/Logo';
import { SiteNav } from '@/components/SiteNav';
import css from './Header.module.css';

// Шапка лишається серверною; клієнтський лише SiteNav (стан бургер-меню).
export const Header = () => {
  return (
    <header className={css.header}>
      <div className={`container ${css.inner}`}>
        <Logo />
        <SiteNav />
      </div>
    </header>
  );
};
