import type { Metadata } from 'next'
import { loadProjects } from '../../content/data-loader'
import DocsShell from '../_components/docs-shell'

export const metadata: Metadata = {
  title: 'Works — KIM CHANSOO',
  description: '개인 프로젝트 상세 소개',
}

export default async function WorksLayout({ children }: { children: React.ReactNode }) {
  const projects = await loadProjects()
  const items = projects.map(({ slug, title, year, status }) => ({ slug, title, label: `${year} · ${status}` }))

  return (
    <DocsShell base="/works" title="Works" listLabel="Projects" ariaLabel="프로젝트 목록" items={items}>
      {children}
    </DocsShell>
  )
}
