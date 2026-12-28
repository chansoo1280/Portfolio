import Link from 'next/link'
import BackToHomeLink from './back-to-home-link'
import { BrandMark } from './icon'
import DocsSidebar, { type SidebarItem } from './docs-sidebar'
import './docs.css'

interface DocsShellProps {
  base: string
  title: string
  listLabel: string
  ariaLabel: string
  items: SidebarItem[]
  children: React.ReactNode
}

/** 읽기 중심의 상세/목록 공통 셸. 좁은 화면에서는 본문 폭을 우선한다. */
export default function DocsShell({ base, title, listLabel, ariaLabel, items, children }: DocsShellProps) {
  return (
    <div className="docs-shell">
      <header className="docs-header">
        <div className="docs-container docs-header-inner">
          <Link href="/" className="docs-brand"><BrandMark className="docs-brand-mark" /><span className="docs-brand-name">KIM CHANSOO<span aria-hidden="true">.</span></span></Link>
          <nav className="docs-top-nav" aria-label="페이지 메뉴">
            <Link href="/works" aria-current={base === '/works' ? 'location' : undefined}>프로젝트</Link>
            <Link href="/engineering" aria-current={base === '/engineering' ? 'location' : undefined}>엔지니어링 글</Link>
          </nav>
          <BackToHomeLink section={base.replace('/', '')} />
        </div>
      </header>
      <div className="docs-container docs-layout">
        <DocsSidebar base={base} listLabel={listLabel} ariaLabel={ariaLabel} items={items} />
        <main id="home" tabIndex={-1} className="docs-main" aria-label={title}>
          {children}
        </main>
      </div>
    </div>
  )
}