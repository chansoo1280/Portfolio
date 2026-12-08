import type { Project } from '../../content/data-loader'

export function ProjectLinks({ project }: { project: Project }) {
  if (!project.links?.length) return null
  return (
    <>
      {project.links.map((l) => (
        <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="btn btn-external">
          {l.label}
        </a>
      ))}
    </>
  )
}
