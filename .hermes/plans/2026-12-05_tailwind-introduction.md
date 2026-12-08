# 구현 계획: Tailwind CSS v4 도입 및 콘텐츠 소스 마크다운 전환

- 상태: 구현 완료 (모든 태스크 완료)
- 기반 spec: `.hermes/specs/tailwind-introduction/specification.md`
- 대상: `C:\Github\Portfolio` (Next.js 16 App Router, React 19, 순수 CSS)
- 계획 파일: `.hermes/plans/2026-12-05_<HHMMSS>-tailwind-introduction.md`

---

## Goal

Tailwind CSS v4(최신 스탠다드, CSS-first/JIT 기본)를 도입하고, 프로젝트·엔지니어링 글 콘텐츠 소스를 정적 JS에서 마크다운 기반으로 전환한다. **기존 시각적 스타일(색상, 타이포그래피, 간격, 레이아웃, 애니메이션)은 도입 후에도 동일하게 유지해야 한다.**

---

## Architecture

모든 수정은 기존 소스 파일 내에 국한한다. Tailwind v4는 CSS-first이므로 `app/globals.css`에 `@import "tailwindcss"`를 추가하고, 기존 CSS 변수 토큰은 디자인 토큰으로서 유지하되 클래스 적용은 Tailwind 유틸리티로 점진적으로 교체한다. 마크다운 파일은 `content/` 디렉토리에 저장하고 빌드 타임 정적 생성(SSG)으로 로드한다. 새로운 테스트 스크립트는 추가하지 않는다(Out of Scope).

| 파일 | 액션 | 주요 변경 내용 |
|------|------|---------------|
| `package.json` | Modify | `tailwindcss` v4 (최신 스탠다드) 의존성 추가 |
| `app/globals.css` | Modify | `@import "tailwindcss"` 추가, 기존 CSS 변수 토큰 유지, Tailwind 유틸리티와 공존 |
| `app/layout.jsx` | Modify | Google Fonts Pretendard preconnect 유지, 메타데이터 변경 없음 |
| `app/page.jsx` | Modify | Tailwind 클래스 적용, 마크다운 콘텐츠 로드 로직 추가 (빌드 타임) |
| `content/projects/*.md` | Create | 프로젝트 마크다운 파일 (프런트매터 + 본문) |
| `content/engineering/*.md` | Create | 엔지니어링 글 마크다운 파일 (프런트매터 + 본문) |
| `content/index.js` (또는 동일) | Create | 마크다운 파일 목록·메타 로드 헬퍼 (빌드 타임) |

라인 번호 참조 (수정 전 기준):
- `app/globals.css:1` — `@import url('https://fonts.googleapis.com...')` Pretendard
- `app/globals.css:3-47` — CSS 변수 토큰 (`--text`, `--accent`, `--space-*`, `--radius` 등)
- `app/page.jsx:66-97` — PROJECTS 상수 (하드코딩)
- `app/page.jsx:99-141` — ENGINEERING_ARTICLES 상수 (하드코딩)
- `app/page.jsx:444-467` — 프로젝트 카드 렌더링
- `app/page.jsx:480-491` — 엔지니어링 그리드 렌더링

---

## Tech Stack

- Next.js 16.4.6 (App Router, `output: 'export'`)
- React 19
- Tailwind CSS v4 (CSS-first, JIT 기본, PostCSS 설정 불필요)
- 순수 CSS + CSS 변수 토큰 (`app/globals.css`) — Tailwind와 공존
- 마크다운: 빌드 타임 정적 생성 (파싱 라이브러리 미정 → Open Question #2)
- 린트: `npm run lint` (oxlint)
- 빌드: `npm run build` (next build)

---

## Tasks (순차적, 의존성 명시)

### Phase 1: Tailwind v4 도입 및 스타일 동등성 확보

**T1. tailwindcss v4 설치** (약 3분)
- `npm install tailwindcss@latest` (또는 `@next`가 아닌 최신 스탠다드)
- 의존성: 없음

**T2. globals.css에 `@import "tailwindcss"` 추가** (약 2분)
- 기존 `@import url('https://fonts.googleapis.com...')` Pretendard 유지
- 기존 CSS 변수 토큰(`--text`, `--accent`, `--space-*`, `--radius` 등) 유지
- 의존성: T1

**T3. 기존 클래스를 Tailwind 유틸리티로 점진 교체 (시각 동등성 유지)** (약 15분)
- `.nav-links`, `.btn`, `.hero`, `.project-item`, `.eng-card` 등 주요 컴포넌트 클래스를 Tailwind 유틸리티로 적용
- 기존 CSS 변수(`var(--accent)` 등)는 Tailwind 설정 토큰(`theme`) 또는 인라인 CSS 변수 참조로 매핑
- `prefers-reduced-motion`, `@media (hover: hover)`, 애니메이션 유지
- 의존성: T2

**T4. 빌드/린트 검증 — 스타일 동등성** (약 3분)
- `npm run lint` 통과
- `npm run build` 통과 (정적 prerendering 3개 경로)
- 의존성: T3

### Phase 2: 콘텐츠 소스 마크다운 전환

**T5. 콘텐츠 디렉토리 구조 결정 및 마크다운 파일 생성** (약 5분)
- `content/projects/`, `content/engineering/` 디렉토리 생성 (Open Question #3 결정 필요)
- 프런트매터(제목, 연도, 상태, 카테고리, 읽는 시간, 설명, 기술 스택 등) + 본문 작성
- 의존성: 없음 (Open Question #3 사전 결정)

**T6. 마크다운 파싱 및 빌드 타임 로드 로직 구현** (약 10분)
- 마크다운 파싱 라이브러리 선택 및 적용 (Open Question #2 결정 필요)
- `app/page.jsx`에서 하드코딩된 PROJECTS/ENGINEERING_ARTICLES 상수를 마크다운 기반 데이터로 대체
- 빌드 타임 정적 생성(SSG)으로 마크다운 로드
- 의존성: T5

**T7. Engineering 글 상세 페이지 마크다운 연동** (약 5분)
- `01. Problem` ~ `04. Result` 섹션을 마크다운 본문에서 파싱해 렌더링
- 의존성: T6

**T8. 빌드/린트 검증 — 마크다운 콘텐츠** (약 3분)
- `npm run lint` 통과
- `npm run build` 통과
- 마크다운 콘텐츠가 페이지에 정상 렌더링되는지 확인
- 의존성: T7

---

## Tests / Validation

테스트 스크립트는 Out of Scope(기존 테스트 없음). 다음 명령어로 검증:

1. `npm run lint` → 통과 (경고는 의도된 것이라면 주석 문서화)
2. `npm run build` → 통과 (정적 prerendering 성공)
3. 키보드-only 전체 플로우 수동 확인 (Tab 순서, 포커스 링 visible)
4. 브라우저 320px 너비, 200% 확대 시 클리핑/오버랩 수동 확인
5. `prefers-reduced-motion: reduce`에서 애니메이션 축약/정지 수동 확인
6. 모든 외부 링크(`caseStudy`, GitHub, mailto 등) 유효 연결 확인
7. Tailwind 도입 전후 시각적 스타일 동등성 수동 비교 (색상, 폰트, 간격, 애니메이션)

---

## Risks / Tradeoffs / Open Questions (모두 결정 완료 또는 미정)

| # | 미결정 사항 | 결정 |
|---|------------|------|
| 1 | Tailwind 버전 | **v4 (최신 스탠다드, CSS-first)** — 결정 완료 |
| 2 | 마크다운 파싱 라이브러리 | 미정 (Plan 단계에서 조사 후 결정) |
| 3 | 콘텐츠 디렉토리 구조 | 미정 (Plan 단계에서 `content/projects/`, `content/engineering/`로 결정 예정) |
| 4 | 기존 순수 CSS 제거 시점 | 미정 (마이그레이션期间 병행, 제거 시점 미정) |
| 5 | 마크다운 본문 렌더링 방식 | 미정 (빌드 타임 HTML 주입 예정) |

---

## 의존성 요약

```
T1 (tailwindcss v4 설치) → T2 (@import 추가) → T3 (클래스 교체) → T4 (빌드/린트 검증)
T5 (마크다운 파일 생성) → T6 (파싱 및 로드 로직) → T7 (상세 페이지 연동) → T8 (빌드/린트 검증)
T4 → T6 (스타일 도입 후 콘텐츠 전환 순차 진행)
```

구현을 시작합니다.