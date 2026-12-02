import Link from 'next/link';
import { notFound } from '@/content/pl';
import css from './NotFound.module.css';

export const NotFound = () => {
  return (
    <section className={`container ${css.page}`}>
      <p className={css.code} aria-hidden="true">
        {notFound.code}
      </p>
      <h1 className={css.title}>{notFound.title}</h1>
      <p className={css.text}>{notFound.text}</p>
      <Link href={notFound.homeLink.href} className={css.link}>
        {notFound.homeLink.label}
      </Link>
    </section>
  );
};
