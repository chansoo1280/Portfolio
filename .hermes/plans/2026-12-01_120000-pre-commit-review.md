# 구현 계획: 포트폴리오 사이트 커밋 전 검토 및 수정

- 상태: 작성 중 (구현 전)
- 기반 spec: `.hermes/specs/pre-commit-review/specification.md`
- 대상: `C:\Github\Portfolio` (Next.js 16 App Router, React 19, 순수 CSS)
- 계획 파일: `.hermes/plans/2026-12-01_120000-pre-commit-review.md`

---

## Goal

PRE_COMMIT_REVIEW.md의 9개 발견 사항 + 린트 경고 1건을 spec의 FR-1 ~ FR-10 수용 기준으로 구현한다. 추가 의존성 없이 기존 스택(Next.js 16, React 19, 순수 CSS) 내에서만 수정한다.

---

## Architecture

모든 수정은 기존 3개 소스 파일(`app/layout.jsx`, `app/page.jsx`, `app/globals.css`) 내에 국한한다. CSS 애니메이션/호버/포커스 스타일은 `app/globals.css`에서 미디어 쿼리(`prefers-reduced-motion`, `hover`)로 제어하고, 링크 텍스트·skip-to-content·인라인 스타일 정리는 `app/page.jsx`와 `app/layout.jsx`에서 JSX/CSS 클래스 수준으로 처리한다. 새로운 의존성이나 테스트 스크립트는 추가하지 않는다(Out of Scope).

---

## Tech Stack

- Next.js 16.4.6 (App Router, `output: 'export'`)
- React 19
- 순수 CSS + CSS 변수 토큰 (`app/globals.css`)
- 린트: `npm run lint` (oxlint)
- 빌드: `npm run build` (next build)

---

## Files

| 파일 | 액션 | 주요 변경 내용 |
|------|------|---------------|
| `app/globals.css` | Modify | prefers-reduced-motion 래핑, nav-links focus-visible, 100dvh, eng-grid 브레이크포인트, hover 미디어 쿼리, 인라인 스타일 대체 클래스 추가 |
| `app/page.jsx` | Modify | 링크 목적지 설명 텍스트, skip-to-content 연결, 인라인 style → CSS 클래스/토큰, prefers-reduced-motion 애니메이션 제어 |
| `app/layout.jsx` | Modify | skip-to-content 링크 추가, metadata 분리 (린트 경고 완화 또는 주석 문서화) |

라인 번호 참조 (수정 전 기준):
- `app/globals.css:265-325` — highlight/underline 애니메이션
- `app/globals.css:160-173` — nav-links a 호버/포커스
- `app/globals.css:226` — .hero min-height: 100vh
- `app/globals.css:566` — .eng-grid grid-template-columns
- `app/layout.jsx:3` — metadata export (린트 경고)
- `app/page.jsx:75,85,95` — caseStudy: '#'
- `app/page.jsx:445-447` — "상세 보기" 링크
- `app/page.jsx:474` — "글 읽기 →" 링크

---

## Tasks (순차적, 의존성 명시)

각 태스크는 2-5분 단위로 분해. 앞선 태스크 완료 후 다음 태스크 시작.

### Phase 1: HIGH 등급 (접근성 + 모션)

**T1. globals.css에 prefers-reduced-motion 래퍼 추가** (약 3분)
- `@media (prefers-reduced-motion: no-preference)` 블록 추가
- `.highlight-word`, `.underline-word` 애니메이션을 이 블록 안으로 이동
- 축약 모드(`reduce`)에서는 기본 스타일(정지/opacity cross-fade) 유지
- 의존성: 없음

**T2. globals.css에 .nav-links a :focus-visible 스타일 추가** (약 2분)
- `.nav-links a:focus-visible`에 `outline: 2px solid var(--accent)`, `outline-offset: 2px` 추가
- 의존성: 없음

**T3. page.jsx 스크롤 트리거 애니메이션에 prefers-reduced-motion 적용** (약 3분)
- IntersectionObserver 트리거 전 `window.matchMedia('(prefers-reduced-motion: reduce)')` 확인
- reduce 모드에서는 애니메이션 클래스(`visible`)를 즉시 추가하거나 생략
- 의존성: T1

### Phase 2: MEDIUM 등급 (라이팅 + 접근성)

**T4. 프로젝트 카드 링크 목적지 설명 텍스트 변경** (약 3분)
- "상세 보기" → "프로젝트 상세 보기" (Open Questions #2 결정: 공통 패턴)
- `href="#"`는 현 상태 유지 (Open Questions #1 결정)
- 의존성: 없음

**T5. 엔지니어링 카드 "글 읽기 →" 링크 목적지 설명 텍스트 변경** (약 2분)
- "글 읽기 →" → "엔지니어링 글 읽기" 등 목적지 설명 텍스트
- 의존성: 없음

**T6. layout.jsx에 skip-to-content 링크 추가** (약 3분)
- `<body>` 내 첫 포커스 가능 요소로 skip-to-content 링크 추가
- href="#home" 또는 본문 첫 섹션 연결
- CSS로 시각적 숨김(포커스 시 표시) 처리
- 의존성: 없음

### Phase 3: LOW 등급 (레이아웃 + UI + 타이포그래피)

**T7. .hero min-height를 100dvh로 변경** (약 2분)
- `min-height: 100vh` → `min-height: 100vh; min-height: 100dvh;` (Open Questions #3: fallback 포함)
- 의존성: 없음

**T8. .eng-grid에 480–768px 브레이크포인트 추가** (약 3분)
- `@media (max-width: 768px)`에서 `grid-template-columns: repeat(2, 1fr)` 또는 `1fr`
- 480px 이하는 1열
- 의존성: 없음

**T9. 호버 스타일에 @media (hover: hover) 래핑** (약 3분)
- `.nav-links a:hover`, `.btn:hover` 등을 `@media (hover: hover)`로 감싸기
- 터치 기기 호버 래치 방지
- 의존성: 없음

**T10. page.jsx 인라인 style → CSS 클래스/토큰 통합** (약 5분)
- `style={{ padding: 'var(--space-24) 0' }}` 등 인라인 style을 CSS 클래스로 대체
- `globals.css`에 필요한 클래스 추가 (예: `.section-padding`, `.flex-column-gap-16` 등)
- 모든 인라인 style 제거 (Open Questions #4: 전체 제거)
- 의존성: T9와 병행 가능

**T11. layout.jsx 린트 경고 처리 (metadata 분리 또는 주석 문서화)** (약 3분)
- `metadata` 상수를 별도 파일로 분리하거나, 의도된 경고임을 주석으로 문서화
- `npm run lint` 경고 제거 또는 의도 문서화
- 의존성: 없음

---

## Tests / Validation

테스트 스크립트는 Out of Scope(기존 테스트 없음). 다음 명령어로 검증:

1. `npm run lint` → 통과 (경고는 의도된 것이라면 주석 문서화)
2. `npm run build` → 통과 (3개 경로 정적 prerendering)
3. 키보드-only 전체 플로우 수동 확인 (Tab 순서, 포커스 링 visible)
4. 브라우저 320px 너비, 200% 확대 시 클리핑/오버랩 수동 확인
5. `prefers-reduced-motion: reduce`에서 애니메이션 축약/정지 수동 확인
6. 모든 외부 링크(`caseStudy`, GitHub, mailto 등) 유효 연결 확인

---

## Risks / Tradeoffs / Open Questions (모두 결정 완료)

| # | 미결정 사항 | 결정 |
|---|------------|------|
| 1 | `caseStudy: '#'` 처리 | 현 상태(`'#'`) 유지, 나중에 추가할 예정 |
| 2 | 링크 목적지 설명 텍스트 패턴 | 공통 패턴("프로젝트 상세 보기")로 통일 |
| 3 | `100dvh` fallback 여부 | fallback 포함 (`min-height: 100vh; min-height: 100dvh;`) |
| 4 | 인라인 스타일 전체 제거 여부 | 전체 제거 |

---

## 의존성 요약

```
T1 (애니메이션 래핑) → T3 (스크롤 트리거 제어)
T2 (포커스 링) → 독립
T4, T5 (링크 텍스트) → 독립
T6 (skip-to-content) → 독립
T7 (100dvh) → 독립
T8 (그리드 브레이크포인트) → 독립
T9 (호버 가드) → T10과 병행 가능
T10 (인라인 스타일 통합) → T9와 병행 가능
T11 (린트 경고) → 독립
```

구현을 시작합니다.
