import './globals.css'

export const metadata = {
  title: '포트폴리오',
  description: '간단한 포트폴리오 페이지',
}

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </head>
      <body>{children}</body>
    </html>
  )
}