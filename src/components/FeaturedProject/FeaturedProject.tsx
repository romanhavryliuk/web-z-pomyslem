import Image from 'next/image';
import { featuredProject } from '@/content/pl';
import { Button } from '@/components/Button';
import { Pill } from '@/components/Pill';
import css from './FeaturedProject.module.css';

const { screens, facts } = featuredProject;

// Заміряні ширини скрінів у макеті: 375 → 244/65, 768 → 480/122, 1440 → 419/118.
const DESKTOP_SIZES =
  '(min-width: 1440px) 420px, (min-width: 768px) 480px, 65vw';
const MOBILE_SIZES = '(min-width: 768px) 122px, 18vw';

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
        <div className={css.actions}>
          <Button href={featuredProject.demo.href} size="md">
            {featuredProject.demo.label}
          </Button>
        </div>
      </div>
    </article>
  );
};
