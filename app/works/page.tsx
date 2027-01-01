import Link from 'next/link'
import { loadProjects } from '../../content/data-loader'
import { ArrowIcon } from '../_components/icon'
import { ProjectPreview } from '../_components/project-preview'

export default async function WorksIndex() {
  const projects = await loadProjects()
  return (
    <div className="docs-index">
      <h1 className="section-title">프로젝트</h1>
      <p className="section-desc">직접 기획하고 개발한 프로젝트입니다.</p>
      <ul className="docs-project-list">
        {projects.map((project) => (
          <li key={project.slug}>
            <Link href={`/works/${project.slug}`} className="docs-project-row">
              <ProjectPreview project={project} placement="list" />
              <div className="docs-list-copy">
                <span className="docs-status">{project.status === 'Released' ? '출시' : project.status === 'In Progress' ? '개발 중' : project.status} · {project.year}</span>
                <h2>{project.title}</h2>
                <p>{project.desc}</p>
                <ul className="project-tech">{project.tech.map(tech => <li key={tech} className="tech-chip">{tech}</li>)}</ul>
                <span className="docs-list-action">프로젝트 상세 보기 <ArrowIcon /></span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}