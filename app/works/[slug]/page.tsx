import Link from 'next/link'
import { ArrowIcon } from '../../_components/icon'
import { ProjectPreview } from '../../_components/project-preview'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { loadProjects } from '../../../content/data-loader'
import { ProjectLinks } from '../../_components/project-links'

interface Params {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const projects = await loadProjects()
  return projects.map((p) => ({ slug: p.slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const project = (await loadProjects()).find((p) => p.slug === slug)
  if (!project) return {}
  const title = `${project.title} — Works`
  const description = project.desc.replace(/\n/g, ' ')
  const images = project.image ? [`/Portfolio${project.image}`] : undefined
  return {
    title,
    description,
    openGraph: { type: 'article', title, description, url: `/Portfolio/works/${project.slug}/`, images },
    twitter: { card: images ? 'summary_large_image' : 'summary', title, description, images },
  }
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params
  const projects = await loadProjects()
  const index = projects.findIndex((p) => p.slug === slug)
  if (index === -1) notFound()

  const project = projects[index]
  const prev = projects[index - 1]
  const next = projects[index + 1]

  return (
    <article className="docs-article">
      <nav aria-label="현재 위치" className="mb-6 text-xs text-text-muted">
        <Link href="/works" className="docs-back"><ArrowIcon direction="left" /> 프로젝트</Link>
        <span className="mx-2">/</span>
        <span>{project.title}</span>
      </nav>

      <header className="mb-10 border-b border-border pb-8">
        <div className="mb-4 flex items-center gap-3">
          <span className="docs-status">{project.status === "Released" ? "출시" : project.status === "In Progress" ? "개발 중" : project.status}</span>
          <span className="badge">{project.year}</span>
        </div>
        <h1 className="section-title">{project.title}</h1>
        <p className="section-desc mb-6 whitespace-pre-line">{project.desc}</p>
        <div className="project-tech mb-0">
          {project.tech.map((t) => (
            <span key={t} className="tech-chip">{t}</span>
          ))}
        </div>
        {project.links?.length ? (
          <div className="project-actions mt-6">
            <ProjectLinks project={project} />
          </div>
        ) : null}
      </header>

      <ProjectPreview project={project} className="mb-10" />

      <div className="doc-content" dangerouslySetInnerHTML={{ __html: project.html }} />

      <nav aria-label="이전·다음 프로젝트" className="mt-16 grid grid-cols-1 gap-4 border-t border-border pt-8 sm:grid-cols-2">
        {prev ? (
          <Link href={`/works/${prev.slug}`} className="pager-card">
            <span className="pager-card-label"><ArrowIcon direction="left" />이전 프로젝트</span>
            <span className="block text-sm font-medium text-text">{prev.title}</span>
          </Link>
        ) : <span />}
        {next && (
          <Link href={`/works/${next.slug}`} className="pager-card text-right">
            <span className="pager-card-label">다음 프로젝트<ArrowIcon /></span>
            <span className="block text-sm font-medium text-text">{next.title}</span>
          </Link>
        )}
      </nav>
    </article>
  )
}
