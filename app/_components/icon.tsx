// 링크·버튼용 화살표 아이콘. 텍스트 화살표(→, ↗) 대신 사용한다.
// 부모의 hover에서 방향대로 살짝 움직이는 효과는 globals.css의 .icon-* 규칙이 맡는다.
type Direction = 'right' | 'left' | 'up' | 'up-right' | 'down'

const PATHS: Record<Direction, string> = {
  right: 'M5 12h14M13 6l6 6-6 6',
  left: 'M19 12H5M11 6l-6 6 6 6',
  up: 'M12 19V5M6 11l6-6 6 6',
  'up-right': 'M7 17L17 7M8 7h9v9',
  down: 'M12 5v14M6 13l6 6 6-6',
}

export function ArrowIcon({ direction = 'right', className = '' }: { direction?: Direction; className?: string }) {
  return (
    <svg
      className={`icon icon-${direction} ${className}`}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={PATHS[direction]} />
    </svg>
  )
}

/** 문서 열기 링크: 인쇄를 실행하는 버튼이 아니라 이력서 페이지로 이동합니다. */
export function DocumentIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`icon icon-document ${className}`}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
      <path d="M14 3v6h6M8 13h8M8 17h8" />
    </svg>
  )
}

export function BrandMark({ className = '' }: { className?: string }) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M10 1v18M1 10h18M3.6 3.6l12.8 12.8M16.4 3.6 3.6 16.4" />
    </svg>
  )
}