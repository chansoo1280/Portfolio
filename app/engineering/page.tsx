import Link from 'next/link'
import { loadEngineeringArticles } from '../../content/data-loader'
import ArticleFlow from '../_components/article-flow'
import { ArrowIcon } from '../_components/icon'

export default async function EngineeringIndex() {
  const articles = await loadEngineeringArticles()
  return (
    <div className="docs-index">
      <h1 className="section-title">엔지니어링 글</h1>
      <p className="section-desc">개발하면서 고민한 설계, 테스트, AI 활용에 대한 기록입니다.</p>
      <ul className="docs-article-list">
        {articles.map((article) => (
          <li key={article.slug}>
            <Link href={`/engineering/${article.slug}`} className="docs-article-row">
              <div className="docs-list-copy">
                <div className="docs-list-meta"><span>{article.category}</span><span>{article.readTime}</span></div>
                <h2>{article.title}</h2>
                <p>{article.desc}</p>
                <span className="docs-list-action">글 읽기 <ArrowIcon /></span>
              </div>
              {article.diagram && <ArticleFlow diagram={article.diagram} />}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}