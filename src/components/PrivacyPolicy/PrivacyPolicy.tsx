import Link from 'next/link';
import { privacyPolicy } from '@/content/pl';
import css from './PrivacyPolicy.module.css';

const TITLE_ID = 'polityka-title';

export const PrivacyPolicy = () => {
  return (
    <article aria-labelledby={TITLE_ID} className={`container ${css.page}`}>
      <Link href={privacyPolicy.backLink.href} className={css.backLink}>
        {privacyPolicy.backLink.label}
      </Link>
      <header className={css.header}>
        <h1 id={TITLE_ID} className={css.title}>
          {privacyPolicy.title}
        </h1>
        <p className={css.updated}>{privacyPolicy.updated}</p>
        <p className={css.lead}>{privacyPolicy.lead}</p>
      </header>

      {privacyPolicy.sections.map((section, index) => (
        <section
          key={section.id}
          id={section.id}
          aria-labelledby={`${section.id}-title`}
          className={css.section}
        >
          <h2 id={`${section.id}-title`} className={css.sectionTitle}>
            <span className={css.number} aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            {section.title}
          </h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph} className={css.paragraph}>
              {paragraph}
            </p>
          ))}
          {section.items.length > 0 && (
            <ul className={css.list}>
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
          {section.link && (
            <a href={section.link.href} className={css.link}>
              {section.link.label}
            </a>
          )}
        </section>
      ))}
    </article>
  );
};
