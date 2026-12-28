import { renderArticleDiagram, type ArticleDiagram } from '../../content/article-diagrams'

export default function ArticleFlow({ diagram }: { diagram: ArticleDiagram }) {
  return <div className="docs-diagram-preview" dangerouslySetInnerHTML={{ __html: renderArticleDiagram(diagram, true) }} />
}