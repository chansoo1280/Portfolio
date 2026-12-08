'use client'

import Link from 'next/link'
import { ArrowIcon } from './icon'
import { HOME_RESTORE_KEY } from './home-scroll'

/** 상세 페이지 상단의 '포트폴리오로' 링크. 홈에서 보던 위치로 돌아가도록 표시를 남긴다. */
export default function BackToHomeLink({ section }: { section: string }) {
  return (
    <Link
      href={`/#${section}`}
      onClick={() => sessionStorage.setItem(HOME_RESTORE_KEY, '1')}
      className="inline-flex items-center gap-1 text-sm text-text-secondary transition-colors hover:text-accent"
    >
      <ArrowIcon direction="left" />
      포트폴리오로
    </Link>
  )
}
