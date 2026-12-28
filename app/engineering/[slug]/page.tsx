import Link from 'next/link'
import { ArrowIcon } from '../../_components/icon'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { loadEngineeringArticles } from '../../../content/data-loader'

interface Params {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const articles = await loadEngineeringArticles()
  return articles.map((a) => ({ slug: a.slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const article = (await loadEngineeringArticles()).find((a) => a.slug === slug)
  return article ? { title: `${article.title} — Engineering`, description: article.desc } : {}
}

export default async function EngineeringArticlePage({ params }: Params) {
  const { slug } = await params
  const articles = await loadEngineeringArticles()
  const index = articles.findIndex((a) => a.slug === slug)
  if (index === -1) notFound()

  const article = articles[index]
  const prev = articles[index - 1]
  const next = articles[index + 1]

  return (
    <article className="docs-article">
      <nav aria-label="현재 위치" className="mb-6 text-xs text-text-muted">
        <Link href="/engineering" className="docs-back"><ArrowIcon direction="left" /> 엔지니어링 글</Link>
        <span className="mx-2">/</span>
        <span>{article.category}</span>
      </nav>

      <header className="mb-10 border-b border-border pb-8">
        <h1 className="section-title">{article.title}</h1>
        <p className="section-desc mb-3">{article.desc}</p>
        <span className="text-xs text-text-muted">{article.readTime}</span>
      </header>

      {article.headings.length > 0 && (
        <details className="docs-toc">
          <summary>글 목차 <ArrowIcon direction="down" /></summary>
          <nav aria-label="글 목차">
            <ul>
              {article.headings.map(heading => <li key={heading.id}><a href={`#${heading.id}`}>{heading.title}</a></li>)}
            </ul>
          </nav>
        </details>
      )}
      <div className="doc-content" dangerouslySetInnerHTML={{ __html: article.html }} />

      <nav aria-label="이전·다음 글" className="mt-16 grid grid-cols-1 gap-4 border-t border-border pt-8 sm:grid-cols-2">
        {prev ? (
          <Link href={`/engineering/${prev.slug}`} className="pager-card">
            <span className="pager-card-label"><ArrowIcon direction="left" />이전 글</span>
            <span className="block text-sm font-medium text-text">{prev.title}</span>
          </Link>
        ) : <span />}
        {next && (
          <Link href={`/engineering/${next.slug}`} className="pager-card text-right">
            <span className="pager-card-label">다음 글<ArrowIcon /></span>
            <span className="block text-sm font-medium text-text">{next.title}</span>
          </Link>
        )}
      </nav>
    </article>
  )
}
