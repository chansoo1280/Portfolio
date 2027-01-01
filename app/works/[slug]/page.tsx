import Link from 'next/link'
import { ArrowIcon } from '../../_components/icon'
import { ProjectPreview } from '../../_components/project-preview'
import { ProjectScreenshot } from '../../_components/project-screenshot'
import { ProjectStories } from '../../_components/project-stories'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { loadProjects, loadEngineeringArticles } from '../../../content/data-loader'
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
  const detail = project.detail
  const status = project.status === 'Released' ? '출시' : project.status === 'In Progress' ? '개발 중' : project.status
  const related = detail?.relatedArticles?.length
    ? (await loadEngineeringArticles()).filter(article => detail.relatedArticles?.includes(article.slug))
    : []
  const [hero, ...screenshots] = detail?.screenshots ?? []

  return (
    <article className={`docs-article${detail ? ' project-case-study' : ''}`} data-project-theme={detail?.theme}>
      <nav aria-label="현재 위치" className="project-case-breadcrumb text-xs text-text-muted">
        <Link href="/works" className="docs-back"><ArrowIcon direction="left" /> 프로젝트</Link>
        <span className="mx-2">/</span>
        <span>{project.title}</span>
      </nav>

      {detail ? (
        <>
          <header className="project-case-hero">
            <div className="project-case-hero-copy">
              <p className="project-case-kicker"><strong>{status}</strong><span aria-hidden="true">·</span><span>{detail.platform}</span><span aria-hidden="true">·</span>개인 프로젝트</p>
              <h1 className="section-title">{project.title}</h1>
              <p className="project-case-lead">{detail.intro}</p>
              <dl className="project-case-meta">
                <div><dt>개발 이력</dt><dd>{detail.startedYear} 최초 개발 · {detail.renewedYear} 리뉴얼</dd></div>
                <div><dt>담당</dt><dd>{detail.role}</dd></div>
              </dl>
              <div className="project-actions project-case-actions"><ProjectLinks project={project} /></div>
            </div>
            {hero && <div className="project-case-hero-media"><ProjectScreenshot screen={hero} hero /></div>}
          </header>

          <section className="project-case-features" aria-labelledby="project-features">
            <h2 id="project-features">주요 기능</h2>
            <div className="project-case-feature-layout">
              <ul className="project-case-feature-list">
                {detail.features.map(feature => (
                  <li key={feature.title}><h3>{feature.title}</h3><p>{feature.description}</p></li>
                ))}
              </ul>
              {!detail.stories?.length && screenshots.length > 0 && <div className="project-case-gallery" aria-label="제품 화면">
                {screenshots.map(screen => <ProjectScreenshot key={screen.src} screen={screen} />)}
              </div>}
            </div>
          </section>
          <ProjectStories detail={detail} />
        </>
      ) : (
        <>
          <header className="mb-10 border-b border-border pb-8">
            <div className="mb-4 flex items-center gap-3">
              <span className="docs-status">{status}</span>
              <span className="badge">{project.year}</span>
            </div>
            <h1 className="section-title">{project.title}</h1>
            <p className="section-desc mb-6 whitespace-pre-line">{project.desc}</p>
            <div className="project-tech mb-0">{project.tech.map(t => <span key={t} className="tech-chip">{t}</span>)}</div>
            {project.links?.length ? <div className="project-actions mt-6"><ProjectLinks project={project} /></div> : null}
          </header>
          <ProjectPreview project={project} className="mb-10" />
        </>
      )}

      <div className="doc-content" dangerouslySetInnerHTML={{ __html: project.html }} />

      {related.length > 0 && (
        <section className="project-case-related" aria-labelledby="project-related">
          <h2 id="project-related">관련 엔지니어링 글</h2>
          <ul>{related.map(article => (
            <li key={article.slug}>
              <Link href={`/engineering/${article.slug}`}>
                <span>{article.title}</span><ArrowIcon />
              </Link>
            </li>
          ))}</ul>
        </section>
      )}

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
