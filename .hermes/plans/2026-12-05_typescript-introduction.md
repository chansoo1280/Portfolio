# 구현 계획: TypeScript(.ts/.tsx) 도입

- 상태: 구현 완료 (모든 태스크 완료)
- 기반 spec: `.hermes/specs/typescript-introduction/specification.md`
- 대상: `C:\Github\Portfolio` (Next.js 16 App Router, React 19, JavaScript 소스)
- 계획 파일: `.hermes/plans/2026-12-05_typescript-introduction.md`

---

## Goal

포트폴리오 사이트의 모든 소스 코드를 JavaScript(.jsx/.js)에서 TypeScript(.tsx/.ts)로 도입하고, 정적 타입 검사를 적용한다. 기존 시각적 스타일, 페이지 구조, 동작(애니메이션, 스크롤, 네비게이션)은 도입 후에도 동일하게 유지해야 한다.

---

## Architecture

모든 수정은 기존 소스 파일 내에 국한한다(기능 변경 금지, 타입 주석만 추가). `tsconfig.json`을 프로젝트 루트에 생성하고 Next.js와 호환되게 설정(`strict: true`). 모든 `.jsx`/`.js` 소스 파일을 `.tsx`/`.ts`로 동일 경로 대체한다. `@types/react`, `@types/react-dom`을 활용해 React JSX에 타입을 적용한다. 새로운 테스트 스크립트는 추가하지 않는다(Out of Scope). `package.json`에 `typecheck` 스크립트(`tsc --noEmit`)를 추가한다.

| 파일 | 액션 | 주요 변경 내용 |
|------|------|---------------|
| `package.json` | Modify | `typescript` devDependency 추가, `typecheck` 스크립트(`tsc --noEmit`) 추가 |
| `tsconfig.json` | Create | Next.js 호환 TS 설정, `strict: true`, `jsx: preserve` |
| `content/data-loader.js` | Modify + Rename → `content/data-loader.ts` | 콘텐츠 로드 함수 반환 타입 명시 |
| `app/layout.jsx` | Modify + Rename → `app/layout.tsx` | `RootLayout` props 타입, `metadata` 타입 |
| `app/page.jsx` | Modify + Rename → `app/page.tsx` | `Home` 서버 컴포넌트 props, `EXPERIENCE` 타입, `HomeClient` props 타입 |
| `app/_home-client.jsx` | Modify + Rename → `app/_home-client.tsx` | 클라이언트 컴포넌트 props, 이벤트 핸들러 타입 |

라인 번호 참조 (수정 전 기준):
- `content/data-loader.js:1-56` — `loadProjects`, `loadEngineeringArticles`, `loadContent` 함수
- `app/layout.jsx:1-27` — `metadata`, `RootLayout`
- `app/page.jsx:1-61` — `EXPERIENCE` 상수, `Home` 서버 컴포넌트
- `app/_home-client.jsx:1-397` — `NavBar`, `Divider`, `ExternalLink`, `HomeClient`, 애니메이션/스크롤 로직

---

## Tech Stack

- TypeScript (컴파일러, `tsc --noEmit`로 타입 검사)
- Next.js 16.4.6 (App Router, `output: 'export'`, 내장 TS 지원)
- React 19
- `@types/react`, `@types/react-dom` (이미 devDependencies에 설치됨)
- 린트: `npm run lint` (oxlint)
- 빌드: `npm run build` (next build)
- 타입 체크: `npm run typecheck` (tsc --noEmit)

---

## Tasks (순차적, 의존성 명시, 각 2-5분)

### Phase 1: TypeScript 환경 구성

**T1. typescript 설치** (약 2분)
- `npm install typescript --save-dev`
- 의존성: 없음

**T2. tsconfig.json 생성** (약 3분)
- 프로젝트 루트에 `tsconfig.json` 생성
- Next.js 호환 설정: `lib: ["dom", "dom.iterable", "esnext"]`, `module: "esnext"`, `moduleResolution: "bundler"`, `jsx: "preserve"`, `strict: true`, `noEmit: true`, `isolatedModules: true`, `skipLibCheck: true`
- `include`에 `next-env.d.ts`, `**/*.ts`, `**/*.tsx`, `.next/types/**/*.ts`
- 의존성: T1

**T3. package.json에 `typecheck` 스크립트 추가** (약 2분)
- scripts에 `"typecheck": "tsc --noEmit"` 추가
- 의존성: T2

**T4. baseline typecheck 실행** (약 2분)
- `npm run typecheck` 실행 (JS 파일은 allowJs로 허용, TS 파일 없음이라 에러 없음 또는 최소)
- 의존성: T3

### Phase 2: 소스 파일 TypeScript 마이그레이션 (한 번에 전환)

**T5. content/data-loader.js → data-loader.ts 전환** (약 5분)
- 확장자 `.ts`로 변경
- `loadProjects`, `loadEngineeringArticles`, `loadContent` 반환 타입 명시
- `matter` 파싱 결과 타입, `marked` 반환 타입 처리
- 의존성: T4

**T6. app/layout.jsx → layout.tsx 전환** (약 5분)
- 확장자 `.tsx`로 변경
- `metadata`에 Next.js `Metadata` 타입 적용
- `RootLayout({ children }: { children: React.ReactNode })` props 타입 적용
- 의존성: T4

**T7. app/page.jsx → page.tsx 전환** (약 5분)
- 확장자 `.tsx`로 변경
- `EXPERIENCE` 상수에 타입 적용
- `Home` 서버 컴포넌트 async props 타입 적용
- `HomeClient` props 인터페이스 정의 및 적용
- 의존성: T6, T5

**T8. app/_home-client.jsx → _home-client.tsx 전환** (약 10분)
- 확장자 `.tsx`로 변경
- `'use client'` 디렉티브 유지
- `NavBar`, `Divider`, `ExternalLink`, `HomeClient` 컴포넌트 props 타입 적용
- 이벤트 핸들러(`onClick`, `onNavClick`, `handleHashChange`, `handleScroll`) 타입 적용
- `document.getElementById` 반환 값 null 체크 처리
- `window.matchMedia`, `IntersectionObserver` 등 DOM API 타입 처리
- 의존성: T7

### Phase 3: 검증

**T9. 타입 검사 실행** (약 2분)
- `npm run typecheck` 통과 (타입 에러 없음)
- 의존성: T8

**T10. 린트 실행** (약 2분)
- `npm run lint` 통과
- 의존성: T9

**T11. 빌드 실행** (약 3분)
- `npm run build` 통과 (정적 prerendering 성공)
- 의존성: T10

---

## Tests / Validation

다음 명령어로 검증:

1. `npm run typecheck` → 통과 (타입 에러 없음)
2. `npm run lint` → 통과
3. `npm run build` → 통과 (정적 prerendering 성공)
4. Hero 섹션 순차 애니메이션(800ms, `prefers-reduced-motion`) 동일 동작 수동 확인
5. 키보드-only 전체 플로우 수동 확인 (Tab 순서, 포커스 링 visible)
6. 브라우저 320px 너비, 200% 확대 시 클리핑/오버랩 수동 확인
7. TypeScript 도입 전후 시각적 스타일 동등성 수동 비교 (색상, 폰트, 간격, 애니메이션)

---

## Risks / Tradeoffs / Open Questions (모두 결정 완료)

| # | 미결정 사항 | 결정 |
|---|------------|------|
| 1 | 타입 체크 스크립트 | **추가** (`"typecheck": "tsc --noEmit"`) — 결정 완료 |
| 2 | strict 모드 | **적용** (`strict: true`) — 결정 완료 |
| 3 | 마이그레이션 범위 | **한 번에 전환** — 결정 완료 |
| 4 | 기존 파일 처리 | **동일 경로 대체** — 결정 완료 |

---

## 의존성 요약

```
T1 (typescript 설치) → T2 (tsconfig.json 생성) → T3 (typecheck 스크립트) → T4 (baseline typecheck)
T4 → T5 (data-loader.ts) → T6 (layout.tsx) → T7 (page.tsx) → T8 (_home-client.tsx)
T8 → T9 (typecheck) → T10 (lint) → T11 (build)
```

구현을 시작합니다.

---

## 수렴 (Converge) 완료

**수렴 일자:** 2026-12-05  
**검증 gates:** 모두 통과

| 검증 | 명령 | 결과 |
|------|------|------|
| 타입 체크 | `npm run typecheck` | 통과 (에러 0개) |
| 린트 | `npm run lint` | 통과 (경고 1개: 원본부터 의도된 `metadata` export) |
| 빌드 | `npm run build` | 성공 (정적 prerendering 3/3) |

**Spec 대비 gap analysis:** spec의 모든 Acceptance Criteria(1~8) 충족, 헌법 위반 없음, 범위 creep(Out of Scope 위반) 없음. gap 없음 → 수정 불필요.

**수렴 선언:** 구현 결과와 specification이 1:1 매핑됨을 확인하고 수렴을 선언합니다. 다음 단계(릴리스/배포/다음 spec)로 이관 가능.
