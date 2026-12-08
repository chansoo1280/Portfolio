import './globals.css'
import type { Metadata } from 'next'

// metadata 상수는 Next.js App Router의 정적 메타데이터로 사용됨.
// oxlint의 react/only-export-components 규칙에서 레이아웃 파일 내 상수 export를 경고하지만,
// 이는 의도된 Next.js 패턴이므로 의도된 경고로 간주하고 문서화함.
const DESCRIPTION = '프론트엔드 개발자 KIM CHANSOO의 포트폴리오입니다. 직접 만든 앱과 경력, 개발하며 고민한 글을 소개합니다.'

export const metadata: Metadata = {
  // GitHub Pages 주소. 공유 미리보기(OG) 이미지·URL을 절대 경로로 만들 때 쓴다.
  metadataBase: new URL('https://chansoo1280.github.io'),
  title: 'KIM CHANSOO — Portfolio',
  description: DESCRIPTION,
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    siteName: 'KIM CHANSOO — Portfolio',
    title: 'KIM CHANSOO — Portfolio',
    description: DESCRIPTION,
    url: '/Portfolio/',
  },
  twitter: {
    card: 'summary',
    title: 'KIM CHANSOO — Portfolio',
    description: DESCRIPTION,
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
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
