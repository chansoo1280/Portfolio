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
