'use client'

/** 브라우저 인쇄 창을 연다. 인쇄 창에서 'PDF로 저장'을 고르면 A4 PDF가 된다. */
export default function PrintButton() {
  return (
    <button type="button" className="btn" onClick={() => window.print()}>
      PDF로 저장 (인쇄)
    </button>
  )
}
