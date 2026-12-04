# Specification: Tailwind CSS 도입 및 콘텐츠 소스 마크다운 전환

**경로:** `.hermes/specs/tailwind-introduction/specification.md`  
**상태:** 구현 완료 (구현 후 단일 진실 공급원)  
**소통 언어:** 한국어

---

## 1. Goal

포트폴리오 사이트의 스타일링 도구를 **순수 CSS에서 Tailwind CSS**로 도입하고, 프로젝트/엔지니어링 글 콘텐츠 소스를 정적 JS/JSON에서 **마크다운 기반**으로 전환한다. **기존 시각적 스타일(색상, 타이포그래피, 간격, 레이아웃, 애니메이션)은 도입 후에도 동일하게 유지해야 한다.**

---

## 2. Context / Assumptions

### 현재 상황
- 레포: `C:\Github\Portfolio`, Next.js 16.4.6 (App Router, `output: 'export'`), React 19
- 스타일링: 순수 CSS + CSS 변수 토큰 (`app/globals.css`)
- 폰트: Pretendard (Google Fonts)
- 포인트 컬러: Indigo (`#4f46e5`)
- 콘텐츠 소스: `app/page.jsx` 내 하드코딩된 JS 상수 (PROJECTS, EXPERIENCE, ENGINEERING_ARTICLES 등)
- 페이지 구조: 단일 페이지 섹션 기반 (홈/소개/경력/작품/엔지니어링/연락처)
- 빌드/린트: `npm run build`, `npm run lint` (oxlint)

### 전제 조건
- 사용자는 프론트엔드 개발자 / 프로덕트 엔지니어
- 소재지: 대한민국, 기회 오픈이 가능함
- 기존 스타일 토큰(CSS 변수)은 Tailwind 도입 후에도 디자인 토큰으로서 유지 가능해야 함
- 마크다운 파일은 정적 빌드 시점에 로드되어 SSG로 렌더링됨 (CMS 도입 아님)
- 테스트 스크립트는 없음 (Out of Scope)

---

## 3. Functional Requirements (사용자 스토리 + 수용 기준)

### FR-01: Tailwind 도입 — 스타일링 도구 변경

**사용자 스토리:** 개발자가 유틸리티 퍼스트 CSS를 활용해 스타일을 더 일관되고 유지보수하기 쉽게 관리하고 싶다.

**수용 기준:**
- Given Tailwind CSS가 설치되고 설정된다
- When 기존 페이지를 렌더링한다
- Then 기존 순수 CSS로 정의된 모든 시각적 스타일(색상, 간격, 타이포그래피, 보더, 그림자, 애니메이션)이 동일하게 표시되어야 한다
- Then Tailwind 유틸리티 클래스와 기존 CSS 토큰이 공존하거나, 기존 CSS 토큰이 Tailwind 설정 토큰으로 매핑되어야 한다

### FR-02: 콘텐츠 소스 마크다운 전환

**사용자 스토리:** 방문자가 프로젝트 및 엔지니어링 글을 확인할 때, 콘텐츠가 마크다운 파일로부터 정적으로 로드되어야 한다.

**수용 기준:**
- Given 콘텐츠 디렉토리에 마크다운 파일(`.md`)이 존재한다
- When 빌드 시 정적 생성(SSG)이 수행된다
- Then 각 마크다운 파일의 프런트매터(제목, 연도, 상태, 카테고리, 읽는 시간, 설명, 기술 스택 등)와 본문이 페이지에 렌더링된다
- Then 마크다운 소스 변경 시 `npm run build`로 반영된다

### FR-03: 기존 컴포넌트 구조 유지

**사용자 스토리:** 방문자가 기존과 동일한 페이지/섹션 구성으로 포트폴리오를 탐색하고 싶다.

**수용 기준:**
- Given Tailwind 도입 및 마크다운 전환 후
- When 사용자가 사이트를 탐색한다
- Then Home / About / Projects / Engineering / Contact 5개 섹션이 전역 네비게이션으로 이동 가능하다
- Then Engineering 글 상세 페이지가 `01. Problem` ~ `04. Result` 섹션을 갖는다
- Then 접근성(시맨틱 HTML, 키보드 내비게이션, 명도 대비)이 유지된다

---

## 4. Non-Functional Requirements

| 항목 | 요구사항 |
|------|----------|
| **디자인 컨셉** | 미니멀 에디토리얼 + 엔지니어링 대시보드 (기존과 동일) |
| **시각적 동등성** | Tailwind 도입 전후 기존 스타일과 동일하게 유지 (색상, 폰트, 간격, 애니메이션) |
| **배경** | White / Off-white |
| **텍스트 색상** | Black / Dark Gray |
| **포인트 컬러** | Indigo (`#4f46e5`) |
| **글꼴** | Pretendard |
| **둥근 모서리** | 최소화 (거의 직각, `--radius: 0`) |
| **그림자** | 거의 사용하지 않음 |
| **애니메이션** | 페이지 진입 페이드인 및 Hover 정도만, `prefers-reduced-motion` 준수 |
| **반응형** | 모바일 및 데스크톱 |
| **성능** | Next 빌드로 정적 생성, 초기 로드 시간 최소화 |
| **접근성** | 시맨틱 HTML, 키보드 내비게이션, 충분한 명도 대비 |
| **SEO** | 페이지별 메타 타이틀/설명, og 태그 |

---

## 5. Out of Scope

- 다크 모드 (라이트 테마만 지원)
- 블로그 댓글 / 소셜 공유
- 전체 텍스트 검색
- 사용자 회원가입 / 로그인 / 인증
- CMS 또는 동적 콘텐츠 관리 (마크다운 정적 파일만)
- 과도한 애니메이션
- 기존 순수 CSS 파일 즉시 삭제 (마이그레이션 점진적 진행 가능)
- 클라이언트 측 마크다운 런타임 렌더링 (빌드 타임 정적 생성만)

---

## 6. Acceptance Criteria (이 spec이 완료됐다고 판단할 조건)

1. `npm run lint`이 오류 없이 통과한다 (경고는 의도된 것이라면 주석 문서화)
2. `npm run build`이 오류 없이 성공하고 정적 prerendering이 성공한다
3. Tailwind 도입 전후 모든 섹션의 시각적 스타일이 동일하게 렌더링된다 (색상, 폰트, 간격, 애니메이션)
4. 마크다운 기반 콘텐츠가 빌드 시 정적으로 로드되어 페이지에 표시된다
5. Home / About / Projects / Engineering / Contact 5개 섹션이 전역 네비게이션으로 이동 가능하다
6. Engineering 글 상세 페이지가 `01. Problem` ~ `04. Result` 섹션을 갖는다
7. `prefers-reduced-motion: reduce`에서 애니메이션이 축약/정지된다
8. 모바일 뷰에서 콘텐츠가 깨지지 않고 읽을 수 있다

---

## 7. Open Questions (미결정 사항)

1. **Tailwind 설치 방식:** `tailwindcss` v4 (CSS-first, JIT 기본) — **결정 완료 (최신 스탠다드 버전)**
2. **마크다운 파싱 라이브러리:** `gray-matter` + `marked` — **결정 완료 (빌드 타임 프런트매터 파싱 및 HTML 변환)**
3. **콘텐츠 디렉토리 구조:** `content/projects/`, `content/engineering/` + 네이밍 `NN-<slug>.md` — **결정 완료**
4. **기존 순수 CSS 제거 시점:** `globals.css` 유지 (Tailwind와 병행) — **결정 완료 (중복 클래스 정리 완료)**
5. **마크다운 본문 렌더링:** 빌드 타임 `marked`로 HTML 변환 후 `_home-client.jsx`에서 렌더링 — **결정 완료**

---

## 8. 헌법(speckit-constitution) 준수 확인

- [x] 구현 세부사항(클래스명, Tailwind 설정 값, 마크다운 파서 API)은 포함하지 않음 → Plan 단계로 이관
- [x] 미정 사항은 추측하지 않고 Open Questions로 남김
- [x] "무엇을(What)"만 정의했고 "어떻게(How)"는 포함하지 않음
- [x] 수용 기준이 Given/When/Then으로 테스트 가능하게 작성됨
- [x] Out of Scope 항목이 명확히 명시됨

---

**작성 완료.** 다음 단계(`speckit-plan`)로 진행하기 전, 사용자의 확인을 받습니다.