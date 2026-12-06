import './globals.css'
import type { Metadata } from 'next'

// metadata 상수는 Next.js App Router의 정적 메타데이터로 사용됨.
// oxlint의 react/only-export-components 규칙에서 레이아웃 파일 내 상수 export를 경고하지만,
// 이는 의도된 Next.js 패턴이므로 의도된 경고로 간주하고 문서화함.
export const metadata: Metadata = {
  title: 'KIM CHANSOO — Portfolio',
  description: 'Frontend Developer · Product Engineer',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </head>
      <body>
        <a href="#home" className="skip-to-content">
          본문으로 건너뛰기
        </a>
        {children}
      </body>
    </html>
  )
}
