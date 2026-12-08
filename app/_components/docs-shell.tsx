import Link from 'next/link'
import { ArrowIcon } from './icon'
import DocsSidebar, { type SidebarItem } from './docs-sidebar'

interface DocsShellProps {
  base: string
  title: string
  listLabel: string
  ariaLabel: string
  items: SidebarItem[]
  children: React.ReactNode
}

/** Engineering·Works 상세 페이지가 함께 쓰는 문서형 레이아웃 (상단 바 + 사이드바 + 본문) */
export default function DocsShell({ base, title, listLabel, ariaLabel, items, children }: DocsShellProps) {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 bg-bg border-b border-border">
        <div className="flex items-center justify-between h-[4.5rem] px-6">
          <Link href={base} className="text-lg font-semibold tracking-tight text-text">
            {title} <span className="text-text-muted font-medium">Docs</span>
          </Link>
          <Link href="/" className="inline-flex items-center gap-1 text-sm text-text-secondary transition-colors hover:text-accent">
            <ArrowIcon direction="left" />
            포트폴리오로
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-[72rem] md:flex">
        <DocsSidebar base={base} listLabel={listLabel} ariaLabel={ariaLabel} items={items} />
        <main id="home" className="min-w-0 flex-1 px-6 py-12 md:px-12">
          {children}
        </main>
      </div>
    </div>
  )
}
