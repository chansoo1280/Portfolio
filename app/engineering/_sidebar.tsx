"use client"

import Link from 'next/link'
import { usePathname } from 'next/navigation'

interface SidebarItem {
  slug: string
  number: number
  title: string
  category: string
}

export default function DocsSidebar({ items }: { items: SidebarItem[] }) {
  // trailingSlash 설정 때문에 끝의 / 를 떼고 비교
  const pathname = usePathname().replace(/\/$/, '')

  return (
    <aside className="border-b border-border px-6 py-6 md:sticky md:top-[4.5rem] md:h-[calc(100dvh-4.5rem)] md:w-64 md:shrink-0 md:overflow-y-auto md:border-b-0 md:border-r md:py-12">
      <nav aria-label="엔지니어링 글 목록">
        <Link
          href="/engineering"
          className={`mb-6 block text-sm ${pathname === '/engineering' ? 'font-semibold text-accent' : 'text-text-secondary hover:text-text'}`}
        >
          개요
        </Link>
        <p className="mb-3 text-xs font-medium uppercase tracking-wider text-text-muted">Articles</p>
        <ul className="flex flex-col gap-1">
          {items.map((item) => {
            const href = `/engineering/${item.slug}`
            const active = pathname === href
            return (
              <li key={item.slug}>
                <Link
                  href={href}
                  aria-current={active ? 'page' : undefined}
                  className={`block border-l-2 py-1.5 pl-3 text-sm ${
                    active
                      ? 'border-accent font-semibold text-text'
                      : 'border-transparent text-text-secondary hover:border-border-strong hover:text-text'
                  }`}
                >
                  <span className="block text-xs text-text-muted">{item.category}</span>
                  {item.title}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </aside>
  )
}
