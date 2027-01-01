import type { Project } from '../../content/data-loader'
import { ArrowIcon } from './icon'

export function ProjectLinks({ project }: { project: Project }) {
  const links = project.detail?.links ?? project.links
  if (!links?.length) return null
  return (
    <>
      {links.map((l) => (
        <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="btn">
          {l.label}
          <ArrowIcon direction="up-right" />
        </a>
      ))}
    </>
  )
}
