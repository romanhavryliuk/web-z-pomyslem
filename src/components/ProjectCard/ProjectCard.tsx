import type { projects } from '@/content/pl';
import { ProjectThumb } from '@/components/ProjectThumb';
import css from './ProjectCard.module.css';

type Project = (typeof projects)[number];

type ProjectCardProps = {
  project: Project;
};

export const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <article className={css.card}>
      <ProjectThumb screenshot={project.screenshot} />
      <div className={css.body}>
        <p className={css.type}>{project.type}</p>
        {/* h4: картки йдуть під заголовком «Inne moje projekty» (h3). */}
        <h4 className={css.title}>{project.title}</h4>
        <p className={css.description}>{project.description}</p>
        <a
          href={project.href}
          aria-label={project.ariaLabel}
          className={css.link}
        >
          {project.linkLabel}
        </a>
      </div>
    </article>
  );
};
