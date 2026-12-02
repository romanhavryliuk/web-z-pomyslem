import Image from 'next/image';
import { featuredProject } from '@/content/pl';
import { Button } from '@/components/Button';
import { Pill } from '@/components/Pill';
import css from './FeaturedProject.module.css';

const { screens, facts } = featuredProject;

// На 1440 картка ділиться навпіл, нижче — на всю ширину контейнера.
const DESKTOP_SIZES =
  '(min-width: 1440px) 480px, (min-width: 768px) 560px, 90vw';
const MOBILE_SIZES = '132px';

// Справжні скріни демо в рамках браузера й телефона.
const ProjectShowcase = () => (
  <div className={css.showcase}>
    <div className={css.browser}>
      <div className={css.browserBar} aria-hidden="true">
        <span className={css.browserDot} />
        <span className={css.browserDot} />
        <span className={css.browserDot} />
      </div>
      <Image
        src={screens.desktop.src}
        width={screens.desktop.width}
        height={screens.desktop.height}
        alt={screens.desktop.alt}
        sizes={DESKTOP_SIZES}
        className={css.screen}
      />
    </div>
    <div className={css.phone}>
      <Image
        src={screens.mobile.src}
        width={screens.mobile.width}
        height={screens.mobile.height}
        alt={screens.mobile.alt}
        sizes={MOBILE_SIZES}
        className={css.phoneScreen}
      />
    </div>
  </div>
);

export const FeaturedProject = () => {
  return (
    <article id={featuredProject.id} className={css.card}>
      <ProjectShowcase />
      <div className={css.info}>
        <Pill variant="badge">{featuredProject.badge}</Pill>
        <h3 className={css.title}>{featuredProject.title}</h3>
        <p className={css.lead}>{featuredProject.lead}</p>
        <p className={css.description}>{featuredProject.description}</p>
        <dl className={css.facts}>
          {facts.map((fact) => (
            <div key={fact.id} className={css.fact}>
              <dt className={css.factLabel}>{fact.label}</dt>
              <dd className={css.factValue}>{fact.value}</dd>
            </div>
          ))}
        </dl>
        <ul className={css.tech}>
          {featuredProject.tech.map((item) => (
            <li key={item} className={css.techItem}>
              {item}
            </li>
          ))}
        </ul>
        <div className={css.actions}>
          <Button href={featuredProject.demo.href} size="md">
            {featuredProject.demo.label}
          </Button>
          <a href={featuredProject.code.href} className={css.codeLink}>
            {featuredProject.code.label}
          </a>
        </div>
      </div>
    </article>
  );
};
