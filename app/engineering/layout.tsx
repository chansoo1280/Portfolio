import Link from 'next/link'
import type { Metadata } from 'next'
import { loadEngineeringArticles } from '../../content/data-loader'
import DocsSidebar from './_sidebar'

export const metadata: Metadata = {
  title: 'Engineering — KIM CHANSOO',
  description: '개발하면서 고민한 설계, 테스트, AI 활용에 대한 기록',
}

export default async function EngineeringLayout({ children }: { children: React.ReactNode }) {
  const articles = await loadEngineeringArticles()
  const items = articles.map(({ slug, number, title, category }) => ({ slug, number, title, category }))

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 bg-bg border-b border-border">
        <div className="flex items-center justify-between h-[4.5rem] px-6">
          <Link href="/engineering" className="text-lg font-semibold tracking-tight text-text">
            Engineering <span className="text-text-muted font-medium">Docs</span>
          </Link>
          <Link href="/" className="text-sm text-text-secondary hover:text-text">
            ← 포트폴리오로
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-[72rem] md:flex">
        <DocsSidebar items={items} />
        <main id="home" className="min-w-0 flex-1 px-6 py-12 md:px-12">
          {children}
        </main>
      </div>
    </div>
  )
}
