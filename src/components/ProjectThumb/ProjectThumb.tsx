import Image from 'next/image';
import css from './ProjectThumb.module.css';

// Розміри WebP-файлів у public/images/projects (16:10).
const SCREENSHOT_WIDTH = 720;
const SCREENSHOT_HEIGHT = 450;
// 3 колонки на 1440, 2 — з 768, одна — на телефоні.
const SCREENSHOT_SIZES =
  '(min-width: 1440px) 380px, (min-width: 768px) 340px, 90vw';

type Screenshot = {
  src: string;
  alt: string;
};

type ProjectThumbProps = {
  screenshot: Screenshot;
};

export const ProjectThumb = ({ screenshot }: ProjectThumbProps) => {
  return (
    <div className={css.thumb}>
      <Image
        src={screenshot.src}
        width={SCREENSHOT_WIDTH}
        height={SCREENSHOT_HEIGHT}
        alt={screenshot.alt}
        sizes={SCREENSHOT_SIZES}
        className={css.screenshot}
      />
    </div>
  );
};
