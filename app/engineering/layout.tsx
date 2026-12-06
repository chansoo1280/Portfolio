import type { Metadata } from 'next'
import { loadEngineeringArticles } from '../../content/data-loader'
import DocsShell from '../_components/docs-shell'

export const metadata: Metadata = {
  title: 'Engineering — KIM CHANSOO',
  description: '개발하면서 고민한 설계, 테스트, AI 활용에 대한 기록',
}

export default async function EngineeringLayout({ children }: { children: React.ReactNode }) {
  const articles = await loadEngineeringArticles()
  const items = articles.map(({ slug, title, category }) => ({ slug, title, label: category }))

  return (
    <DocsShell base="/engineering" title="Engineering" listLabel="Articles" ariaLabel="엔지니어링 글 목록" items={items}>
      {children}
    </DocsShell>
  )
}
