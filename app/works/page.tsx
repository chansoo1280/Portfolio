import Link from 'next/link'
import { loadProjects } from '../../content/data-loader'

export default async function WorksIndex() {
  const projects = await loadProjects()

  return (
    <div className="max-w-[48rem]">
      <span className="inline-block text-sm font-medium uppercase tracking-wider text-text-secondary mb-3">Works</span>
      <h1 className="section-title">프로젝트</h1>
      <p className="section-desc">직접 기획하고 개발한 프로젝트입니다.</p>

      <ul className="flex flex-col border-t border-border">
        {projects.map((project) => (
          <li key={project.slug} className="border-b border-border">
            <Link href={`/works/${project.slug}`} className="group block py-6">
              <span className="eng-category">{project.year} · {project.status}</span>
              <h2 className="text-lg font-semibold text-text group-hover:text-accent">{project.title}</h2>
              <p className="mt-1 text-sm text-text-secondary">{project.desc}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
