# Portfolio

개인 포트폴리오 사이트입니다. Next.js 정적 export로 빌드해 GitHub Pages(`/Portfolio`)에 배포합니다.

## 스택

- Next.js (App Router, `output: 'export'`), React, TypeScript
- Tailwind CSS v4
- 콘텐츠: `content/projects`, `content/engineering`의 마크다운 (gray-matter + marked)

## 스크립트

```bash
npm run dev        # 개발 서버
npm run build      # 정적 빌드 (out/)
npm run typecheck  # 타입 검사
npm run lint       # oxlint
npm run deploy     # out/ 을 gh-pages 브랜치로 배포
```
