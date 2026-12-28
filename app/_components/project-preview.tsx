import type { Project } from '../../content/data-loader'

// next.config의 basePath와 같아야 한다 (정적 export에서 <img>는 basePath를 붙여 주지 않음)
const BASE_PATH = '/Portfolio'

export function ProjectPreview({ project, className = '' }: { project: Project; className?: string }) {
  return (
    <div className={`project-preview ${className}`}>
      {project.image ? (
        <img className="project-preview-image" src={`${BASE_PATH}${project.image}`} alt={project.preview} width={project.imageWidth} height={project.imageHeight} loading="lazy" />
      ) : (
        <div className="project-preview-placeholder">{project.preview}</div>
      )}
    </div>
  )
}
