import Link from 'next/link'
import { loadEngineeringArticles } from '../../content/data-loader'

export default async function EngineeringIndex() {
  const articles = await loadEngineeringArticles()

  return (
    <div className="max-w-[48rem]">
      <span className="inline-block text-sm font-medium uppercase tracking-wider text-text-secondary mb-3">Engineering</span>
      <h1 className="section-title">엔지니어링 글</h1>
      <p className="section-desc">개발하면서 고민한 설계, 테스트, AI 활용에 대한 기록입니다.</p>

      <ul className="flex flex-col border-t border-border">
        {articles.map((article) => (
          <li key={article.slug} className="border-b border-border">
            <Link href={`/engineering/${article.slug}`} className="group block py-6">
              <span className="eng-category">{article.category}</span>
              <h2 className="text-lg font-semibold text-text group-hover:text-accent">{article.title}</h2>
              <p className="mt-1 text-sm text-text-secondary">{article.desc}</p>
              <span className="mt-2 block text-xs text-text-muted">{article.readTime}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
