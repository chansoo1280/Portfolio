'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowIcon } from './icon'

export interface SidebarItem {
  slug: string
  title: string
  label: string
}

interface DocsSidebarProps {
  base: string
  listLabel: string
  ariaLabel: string
  items: SidebarItem[]
}

export default function DocsSidebar({ base, listLabel, ariaLabel, items }: DocsSidebarProps) {
  const pathname = usePathname().replace(/\/$/, '')
  const index = pathname === base
  return (
    <aside className="docs-sidebar" data-index={index || undefined}>
      <details key={pathname} className="docs-mobile-nav">
        <summary>{listLabel} 탐색 <ArrowIcon direction="down" /></summary>
        <SidebarNav base={base} listLabel={listLabel} ariaLabel={ariaLabel} items={items} pathname={pathname} />
      </details>
      <div className="docs-desktop-nav">
        <SidebarNav base={base} listLabel={listLabel} ariaLabel={ariaLabel} items={items} pathname={pathname} />
      </div>
    </aside>
  )
}

function SidebarNav({ base, listLabel, ariaLabel, items, pathname }: DocsSidebarProps & { pathname: string }) {
  return (
    <nav aria-label={ariaLabel}>
      <Link href={base} className="docs-overview" aria-current={pathname === base ? 'page' : undefined}>
        {listLabel} 전체 보기 <ArrowIcon />
      </Link>
      <ul>
        {items.map((item) => {
          const href = `${base}/${item.slug}`
          return (
            <li key={item.slug}>
              <Link href={href} aria-current={pathname === href ? 'page' : undefined}>
                <span>{item.label}</span>
                {item.title}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}