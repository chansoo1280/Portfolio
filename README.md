# Portfolio

프론트엔드 개발자 KIM CHANSOO의 포트폴리오 사이트입니다. 프로젝트, 경력, 엔지니어링 글을 한곳에 정리합니다.

**사이트:** https://chansoo1280.github.io/Portfolio/

## 주요 기능

- **메인 페이지:** 소개, 프로젝트 & 경력, 엔지니어링 글, 연락처를 한 페이지에서 스크롤로 이동
- **프로젝트 상세 페이지** (`/works/<slug>/`): 프로젝트별 설명, 기술 스택, 미리보기, 본문
- **엔지니어링 글** (`/engineering/<slug>/`): 사이드바가 있는 문서형 글 페이지
- 콘텐츠는 마크다운 파일로 관리하고, 빌드할 때 정적 HTML로 생성
- 반응형 레이아웃, 접근성(헤딩 구조, 본문 바로가기, `prefers-reduced-motion`) 고려

## 기술 스택

| 구분 | 사용 기술 |
| --- | --- |
| 프레임워크 | Next.js (App Router, 정적 export), React |
| 언어 | TypeScript |
| 스타일 | Tailwind CSS v4 |
| 콘텐츠 | Markdown (gray-matter, marked) |
| 품질 | oxlint, `tsc --noEmit` |
| 배포 | GitHub Pages (`gh-pages` 브랜치) |

## 시작하기

Node.js 20.9 이상이 필요합니다.

```bash
npm install
npm run dev
```

개발 서버는 http://localhost:3000/Portfolio/ 에서 열립니다. `basePath`가 `/Portfolio`라서 경로 끝까지 입력해야 합니다.

## 스크립트

| 명령 | 설명 |
| --- | --- |
| `npm run dev` | 개발 서버 실행 |
| `npm run build` | 정적 사이트를 `out/`에 빌드 |
| `npm run preview` | 빌드 결과(`out/`)를 로컬에서 확인 |
| `npm run typecheck` | 타입 검사 |
| `npm run lint` | oxlint 실행 |
| `npm run e2e` | Playwright e2e 테스트 (빌드된 `out/` 기준) |
| `npm run deploy` | `out/`을 `gh-pages` 브랜치로 배포 |

## e2e 테스트

`e2e/`의 Playwright 테스트는 빌드된 `out/`을 `http://localhost:4173/Portfolio/`로 띄워서 페이지가 제대로 열리는지와 페이지 이동을 확인합니다.

```bash
npx playwright install chromium   # 처음 한 번
npm run build
npm run e2e
```

CI에서도 빌드 다음에 같은 테스트가 돌아갑니다.

## 배포

```bash
npm run build
npm run deploy
```

`public/.nojekyll`이 빌드 결과에 포함되고, `deploy` 스크립트가 `-t` 옵션으로 숨김 파일까지 올립니다. 이 파일이 없으면 GitHub Pages가 `_next/` 폴더를 빼고 배포해서 CSS와 JS가 깨집니다.

브랜치 흐름은 작업 브랜치 → `dev` → `master`입니다.

## 프로젝트 구조

```
app/
  page.tsx               메인 페이지 (경력 데이터 포함)
  _home-client.tsx       메인 페이지 UI
  engineering/           엔지니어링 글 목록·상세
  works/                 프로젝트 목록·상세
  _components/           문서형 레이아웃, 사이드바
  globals.css            전역 스타일, Tailwind 테마
content/
  projects/              프로젝트 마크다운
  engineering/           엔지니어링 글 마크다운
  data-loader.ts         마크다운 로더
public/                  정적 파일 (.nojekyll 등)
```

## 콘텐츠 추가하기

파일 이름은 `번호-슬러그.md` 형식입니다. 번호는 정렬 순서이고, 나머지가 주소가 됩니다. 예를 들어 `04-my-post.md`는 `/engineering/my-post/`가 됩니다. 본문은 `##`부터 제목을 씁니다. 페이지 제목은 frontmatter의 `title`로 표시됩니다.

### 엔지니어링 글: `content/engineering/`

```md
---
number: '05'
category: 'Workflow'
title: '글 제목'
desc: '목록과 카드에 나오는 한 줄 설명'
readTime: '5 min read'
---

## 소제목

본문
```

메인 화면에는 앞의 3개 글만 표시됩니다.

### 프로젝트: `content/projects/`

```md
---
number: '04'
year: '2026'
status: 'Released'
title: '프로젝트 이름'
desc: '한두 문장 설명'
tech: ['React', 'TypeScript']
preview: '미리보기 영역에 표시할 문구'
---

## 주요 기능

본문
```

경력은 `app/page.tsx`의 `EXPERIENCE` 배열에서 수정합니다.
