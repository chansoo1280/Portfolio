# Specification: 포트폴리오 사이트 커밋 전 검토 및 수정

- 상태: 구현 완료 (수렴 완료)
- 대상: `C:\Github\Portfolio` (Next.js 16 App Router 정적 포트폴리오, 단일 페이지 `/`)
- 기반 문서: `.hermes\PRE_COMMIT_REVIEW.md` (작성일 2026-12-01, better-interface 통합 검토)

---

## Goal

포트폴리오 사이트의 접근성·모션·라이팅·레이아웃·타이포그래피 발견 사항을 Desired State(어떻게 되어야 하는가)로 정의하고, 커밋 전 모든 수정 항목이 검증 가능한 수용 기준으로 완료되도록 한다.

---

## Context / Assumptions

### 현재 상태 (소스 기반 검증 완료)

| 항목 | 내용 |
|------|------|
| 프레임워크 | Next.js 16.4.6 (App Router, `output: 'export'`) |
| 뷰 라이브러리 | React 19 |
| 스타일링 | 순수 CSS + CSS 변수 토큰 (`app/globals.css`). 스타일링 라이브러리 없음 |
| 폰트 | Google Fonts Pretendard (400/500/600), `lang="ko"` |
| 린트 | `npm run lint` (oxlint) — 통과 (1 warning, 주석 문서화) |
| 빌드 | `npm run build` (next build) — 통과 (3개 경로 정적 prerendering) |
| 테스트 | 테스트 스크립트 없음 |

### 현재 소스 파일

- `app/layout.jsx` (18줄) — 루트 레이아웃, 메타데이터
- `app/page.jsx` (519줄) — 모든 페이지 콘텐츠 (클라이언트 컴포넌트)
- `app/globals.css` (789줄) — 전역 스타일 및 토큰

### 프로젝트 특성 (기존 설계 결정, 유지)

- 반경 `--radius: 0` (sharp 보더, 의도적 디자인 결정)
- 다크모드 없음 (단일 라이트 테마)
- 호버/포커스 스타일은 수동 CSS로 관리
- `100vh` 대신 `100dvh` 적용 완료 (fallback 포함)
- 인라인 `style` 제거 완료 (CSS 클래스 및 토큰으로 통합)

### 전제 조건

- 브라우저 렌더링 환경이 없어 포커스 링 시각적 표시, 320px 너비 리플로우, 200% 확대, `prefers-reduced-motion` 동작, 터치 기기 호버 래치는 소스 기반 선언값만으로 판정하며, 실제 브라우저에서 재확인이 필요함 (PRE_COMMIT_REVIEW.md §5 미확인 항목).
- 수정은 기존 스택(Next.js 16, React 19, 순수 CSS) 내에서 수행한다. 새로운 의존성 추가 없음.

---

## Functional Requirements (Desired State)

각 요구사항은 "어떻게 구현할지"가 아닌 "어떤 상태가 되어야 하는지(Desired State)"로만 정의한다. 구현 방식은 Plan 단계에서 결정한다.

### FR-1: 애니메이션 축약 모드 지원 (HIGH, 접근성 + 모션)

**Desired State:** 모든 이동·확대·블러·입장/퇴장 애니메이션는 `prefers-reduced-motion: no-preference`일 때만 동작하고, `prefers-reduced-motion: reduce` 환경에서는 정지된다.

- `.highlight-word`·`.underline-word` 애니메이션: `@media (prefers-reduced-motion: no-preference)`로 래핑, 축약 모드에서는 정지
- `.eng-card` 호버 트랜지션: `@media (hover: hover)`로 래핑, 축약 모드에서는 정지
- 스크롤 트리거 순차 단어 애니메이션: 축약 모드에서는 즉시 표시

**수용 기준 (Given/When/Then):**
- Given `prefers-reduced-motion: reduce` 미디어 쿼리가 적용된 브라우저
- When 페이지의 애니메이션 대상 요소가 화면에 진입하거나 호버된다
- Then 이동·확대·블러·입장/퇴장 애니메이션이 재생되지 않으며, 정지 상태를 유지한다

### FR-2: 키보드 포커스 링 표시 (HIGH, 접근성)

**Desired State:** `.nav-links a`에 키보드 Tab 이동 시 표시되는 2px 포커스 링 스타일이 있다. 마우스 클릭 시에는 불필요한 포커스 링이 표시되지 않는다.

**수용 기준 (Given/When/Then):**
- Given 키보드만으로 사이트를 탐색하는 사용자
- When Tab 키로 `.nav-links a` 요소를 순차 포커스한다
- Then 각 링크에 2px 포커스 링이 시각적으로 표시되고, 포커스 순서는 DOM 순서를 따른다

### FR-3: 링크 목적지 설명 텍스트 (MEDIUM, 라이팅)

**Desired State:** 목적지를 설명하지 않는 모호한 링크 텍스트가 없다. 동일 페이지에 반복되는 링크 텍스트는 각각 고유한 목적지 설명을 가진다.

**수용 기준 (Given/When/Then):**
- Given 스크린 리더 사용자 또는 링크 목록을 탐색하는 사용자
- When 프로젝트 카드의 "프로젝트 상세 보기" 링크와 엔지니어링 카드의 "엔지니어링 글 읽기 →" 링크를 접한다
- Then 각 링크의 텍스트만으로 연결 대상을 파악할 수 있다

### FR-4: 고장난/플레이스홀더 링크 제거 또는 연결 (MEDIUM, 라이팅)

**Desired State:** `caseStudy: '#'`와 같은 고장난 또는 플레이스홀더 링크가 없다. 미리보기 불가 시 링크는 제거되거나 비활성화 처리된다.

**수용 기준 (Given/When/Then):**
- Given 모든 프로젝트 카드와 외부 링크를 순회한다
- When `href="#"` 또는 연결되지 않은 링크를 발견한다
- Then 실제 URL로 연결되거나, 링크가 제거·비활성화되어 클릭 시 부작용이 없다

> Open Questions #1에 따라 `caseStudy: '#'`은 현 상태 유지, 나중에 추가할 예정

### FR-5: Skip to content 링크 (MEDIUM, 접근성)

**Desired State:** `<body>` 내 첫 포커스 가능 요소로 "Skip to content" 링크가 있다. 반복되는 헤더 네비게이션을 키보드로 건너뛸 수 있다.

**수용 기준 (Given/When/Then):**
- Given 키보드만으로 사이트를 탐색하는 사용자
- When 페이지 로드 후 Tab 키를 처음 누른다
- Then "Skip to content" 링크가 첫 포커스 가능 요소로 포커스되고, 활성화 시 본문 콘텐츠로 이동한다

### FR-6: 모바일 뷰포트 높이 단위 (LOW, 레이아웃)

**Desired State:** `.hero`의 `min-height`가 모바일 브라우저 주소 표시줄을 고려한 단위를 사용한다.

**수용 기준 (Given/When/Then):**
- Given 모바일 브라우저에서 사이트를 접속한다
- When 주소 표시줄이 표시/숨김 상태로 변경된다
- Then `.hero` 영역이 뷰포트를 오버플로우하지 않으며, 주소 표시줄 가려짐 없이 콘텐츠가 보인다

### FR-7: 좁은 뷰포트 반응형 그리드 (LOW, 레이아웃)

**Desired State:** `.eng-grid`가 480–768px 구간에서 3열을 유지하지 않고, 카드가 압축되지 않는 열 구성을 가진다.

**수용 기준 (Given/When/Then):**
- Given 480–768px 너비 뷰포트
- When 엔지니어링 미리보기 섹션이 렌더링된다
- Then 그리드 카드가 3열로 강제되지 않으며, 카드 내용이 클리핑되거나 압축되지 않는다

### FR-8: 터치 기기 호버 가드 (LOW, UI)

**Desired State:** 호버 스타일은 `@media (hover: hover)`로 감싸져 있다. 터치 기기에서 호버가 탭 후 래치되어 "붙어 있는" 선택 상태로 읽히지 않는다.

**수용 기준 (Given/When/Then):**
- Given 터치 기기 브라우저
- When 요소를 탭한 후 다른 영역을 터치한다
- Then 호버 스타일이 탭 후 래치된 상태로 유지되지 않으며, 마우스 호버 환경에서만 호버 스타일이 적용된다

### FR-9: 인라인 스타일과 CSS 토큰 통합 (LOW, 타이포그래피/구조)

**Desired State:** 인라인 `style`과 CSS 토큰이 혼용된 구간이 없다. 스타일은 CSS 클래스와 CSS 변수 토큰으로 통합되어 유지보수성과 토큰 중심 일관성이 확보된다.

**수용 기준 (Given/When/Then):**
- Given `app/page.jsx`의 모든 JSX 요소를 검토한다
- When 인라인 `style` 속성을 발견한다
- Then 해당 스타일은 CSS 클래스 또는 CSS 변수 토큰으로 대체되어 있으며, 인라인 `style`은 남지 않는다

### FR-10: 린트 경고 의도 문서화 (선택, LOW)

**Desired State:** `app/layout.jsx:3`의 `react/only-export-components` 경고(`metadata` 상수 export)는 의도된 것이라면 주석으로 문서화되거나, 상수가 별도 파일로 분리되어 경고가 제거된다.

**수용 기준 (Given/When/Then):**
- Given `npm run lint` 실행
- When lint 결과가 출력된다
- Then 새로운 경고가 발생하지 않으며, 기존 경고는 의도된 사항임을 주석으로 문서화했거나 제거되었다

---

## Non-Functional Requirements

| 도메인 | 요구사항 |
|--------|----------|
| 접근성 | 키보드-only로 전체 플로우 완료 가능 (Tab 순서, 포커스 링 visible) |
| 모션 | `prefers-reduced-motion: reduce`에서 애니메이션 축약/정지 |
| 레이아웃 | 320px 너비, 200% 확대 시 클리핑/오버랩 없음 |
| 퍼포먼스 | 추가 의존성 없이 기존 번들 크기 유지 |
| 호환성 | 터치 기기 호버 래치 현상 없음 |

---

## Out of Scope

다음 항목은 실제 구현이 존재하더라도 본 spec에서는 "나중에 구현 예정"으로 명시하며, 본 커밋 범위에 포함하지 않는다.

- 다크모드 (단일 라이트 테마 유지)
- 폼 입력 (현재 폼 없음, 연락처는 mailto/GitHub 링크만)
- 멀티 페이지 라우팅 (단일 페이지 `/` 유지)
- 관리자 UI, 예약 변경 UI, Refresh Token, 페이징 (해당 프로젝트에 해당 없음)
- 테스트 스크립트 추가 (현재 없음, 본 spec 범위 아님)
- `metadata` 상수 분리 (FR-10은 선택/권장 사항)

---

## Acceptance Criteria

이 spec이 완료됐다고 판단할 조건:

1. `npm run lint` 통과 (경고는 의도된 것이라면 주석 문서화)
2. `npm run build` 통과
3. HIGH 등급 2건 (FR-1, FR-2) 모두 적용 및 재빌드 확인
4. MEDIUM 등급 3건 (FR-3, FR-4, FR-5) 모두 적용
5. LOW 등급 5건 (FR-6, FR-7, FR-8, FR-9, FR-10) 모두 적용
6. 키보드-only로 전체 플로우 완료 가능 확인 (Tab 순서, 포커스 링 visible)
7. 브라우저에서 320px 너비, 200% 확대 시 클리핑/오버랩 확인 (자동화 환경 없으면 수동)
8. `prefers-reduced-motion: reduce` 환경에서 애니메이션이 축약/정지되는지 확인
9. 모든 외부 링크(`caseStudy`, GitHub, mailto 등)가 유효한 대상 연결

---

## 수렴 완료 (Converge)

- `npm run lint`: 통과 (경고 1개, 주석 문서화)
- `npm run build`: 통과 (TypeScript + 3개 경로 정적 prerendering)
- 모든 acceptance criteria 구현 완료 (Open Questions 제외 항목은 의도된 범위 밖)
- 구현 결과와 spec이 1:1 매핑됨
- 수렴 일시: 2026-12-01

---

## Open Questions

| # | 미결정 사항 | 선택지 | 추천안 | 결정 |
|---|------------|--------|--------|------|
| 1 | `caseStudy: '#'` 고장난 링크 — 실제 URL이 없을 때 제거할지 비활성화할지 | A) 링크 제거, B) 비활성화(disabled), C) 임시 placeholder URL | A) 링크 제거 (미리보기 불가 시 클릭 유도 방지) | 결정 완료: 현 상태(`'#'`) 유지, 나중에 추가할 예정 |
| 2 | 링크 목적지 설명 텍스트 패턴 | A) 개별 텍스트 ("KIYO 프로젝트 상세 보기" 등), B) 공통 패턴 ("프로젝트 상세 보기") | A) 개별 텍스트 (스크린 리더 명확성) | 결정 완료: 공통 패턴("프로젝트 상세 보기")로 통일 |
| 3 | `100vh` → `100dvh` 교체 시 fallbacks 필요 여부 | A) `100dvh`만 사용, B) `100vh` fallback + `100dvh` | B) fallback 포함 (구 브라우저 호환) | 결정 완료: fallback 포함 (`min-height: 100vh; min-height: 100dvh;`) |
| 4 | 인라인 스타일 통합 우선순위 | A) 전체 제거, B) 동적 계산 스타일만 유지 | A) 전체 제거 (정적 사이트이므로) | 결정 완료: 전체 제거 |

> Open Questions는 clarify() 일괄 질문 금지 — 하나씩 대화형으로 답변을 받으면 스펙의 Open Questions를 "결정 완료: <내용>"으로 즉시 갱신한다.

---

## 참고: PRE_COMMIT_REVIEW.md 발견 사항 → FR 매핑

| PRE_COMMIT_REVIEW # | Severity | 도메인 | 매핑 FR |
|---|----------|--------|---------|
| 1 | HIGH | 접근성 + 모션 | FR-1 |
| 2 | HIGH | 접근성 | FR-2 |
| 3 | MEDIUM | 라이팅 | FR-3 |
| 4 | MEDIUM | 라이팅 | FR-4 |
| 5 | MEDIUM | 접근성 | FR-5 |
| 6 | LOW | 레이아웃 | FR-6 |
| 7 | LOW | 레이아웃 | FR-7 |
| 8 | LOW | UI | FR-8 |
| 9 | LOW | 타이포그래피/구조 | FR-9 |
| 린트 경고 | — | — | FR-10 |
