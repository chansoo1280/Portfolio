import Link from 'next/link'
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
    <article className="max-w-[48rem]">
      <nav aria-label="현재 위치" className="mb-6 text-xs text-text-muted">
        <Link href="/engineering" className="hover:text-text">Engineering</Link>
        <span className="mx-2">/</span>
        <span>{article.category}</span>
      </nav>

      <header className="mb-10 border-b border-border pb-8">
        <h1 className="section-title">{article.title}</h1>
        <p className="section-desc mb-3">{article.desc}</p>
        <span className="text-xs text-text-muted">{article.readTime}</span>
      </header>

      <div className="doc-content" dangerouslySetInnerHTML={{ __html: article.html }} />

      <nav aria-label="이전·다음 글" className="mt-16 grid grid-cols-1 gap-4 border-t border-border pt-8 sm:grid-cols-2">
        {prev ? (
          <Link href={`/engineering/${prev.slug}`} className="block border border-border p-4 hover:border-accent">
            <span className="block text-xs text-text-muted">← 이전 글</span>
            <span className="text-sm font-medium text-text">{prev.title}</span>
          </Link>
        ) : <span />}
        {next && (
          <Link href={`/engineering/${next.slug}`} className="block border border-border p-4 text-right hover:border-accent">
            <span className="block text-xs text-text-muted">다음 글 →</span>
            <span className="text-sm font-medium text-text">{next.title}</span>
          </Link>
        )}
      </nav>
    </article>
  )
}
