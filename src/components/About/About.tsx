import Image from 'next/image';
import { about } from '@/content/pl';
import { SectionHeader } from '@/components/SectionHeader';
import css from './About.module.css';

const TITLE_ID = 'o-mnie-title';
// Фото не ширше 340px на всіх брейкпоінтах.
const PHOTO_SIZES = '340px';

export const About = () => {
  return (
    <section
      id={about.id}
      aria-labelledby={TITLE_ID}
      className={`container ${css.section}`}
    >
      {/* Без priority: блок далеко внизу сторінки. */}
      <Image
        src={about.photo.src}
        width={about.photo.width}
        height={about.photo.height}
        alt={about.photoAlt}
        sizes={PHOTO_SIZES}
        className={css.photo}
      />
      <div className={css.content}>
        <SectionHeader
          eyebrow={about.eyebrow}
          title={about.title}
          titleId={TITLE_ID}
        />
        <p className={css.text}>{about.text}</p>
        <ul className={css.chips}>
          {about.chips.map((chip) => (
            <li key={chip} className={css.chip}>
              {chip}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
