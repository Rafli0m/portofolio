import Image from 'next/image';
import type { ProjectItem } from '@/data/projects';

export default function ProjectPreview({
  project,
  sizes,
  className = '',
}: {
  project: ProjectItem;
  sizes: string;
  className?: string;
}) {
  if (!project.image) {
    return (
      <div className={`project-preview-placeholder ${className}`} aria-hidden="true">
        <span className="material-symbols-outlined">{project.icon}</span>
      </div>
    );
  }

  return (
    <Image
      src={project.image}
      alt={project.alt ?? ''}
      width={1280}
      height={720}
      sizes={sizes}
      className={`project-preview-image ${project.imageContain ? 'project-preview-contained' : ''} ${className}`}
    />
  );
}
