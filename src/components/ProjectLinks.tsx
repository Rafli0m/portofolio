import type { ProjectItem } from '@/data/projects';

export default function ProjectLinks({
  project,
  className = 'btn-code',
}: {
  project: ProjectItem;
  className?: string;
}) {
  return (
    <>
      {project.site && (
        <a className={className} href={project.site} target="_blank" rel="noopener noreferrer">
          <span>Lihat Situs</span>
          <span className="material-symbols-outlined" aria-hidden="true">open_in_new</span>
        </a>
      )}
      {project.repository && (
        <a className={className} href={project.repository} target="_blank" rel="noopener noreferrer">
          <span>{project.repositoryLabel ?? 'GitHub'}</span>
          <span className="material-symbols-outlined" aria-hidden="true">code</span>
        </a>
      )}
      {project.privateSource && <span className="project-private-label">Repositori privat</span>}
    </>
  );
}
