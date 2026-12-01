# 커밋 전 검토 문서 (Pre-Commit Review)

대상: `C:\Github\Portfolio` (Next.js 16 App Router 정적 포트폴리오)
작성 기준: `better-interface` 통합 검토 (접근성·레이아웃·라이팅·타이포그래피·컬러·UI 폴리시·모션)
작성일: 2026-12-01

---

## 1. 현 상태

### 프로젝트 개요
- 단일 페이지 (`/`) 포트폴리오 사이트. 섹션: 홈 / 소개 / 경력 / 작품 / 엔지니어링 미리보기 / 연락처
- 내부 앵커 네비게이션, 외부 링크, 프로젝트 카드, 엔지니어링 카드, 스크롤 트리거 순차 애니메이션 포함
- 다크모드 없음, 폼 입력 없음, 멀티 페이지 라우팅 없음

### 스택 및 명령어
| 항목 | 내용 |
|------|------|
| 프레임워크 | Next.js 16.4.6 (App Router, `output: 'export'`) |
| 뷰 라이브러리 | React 19 |
| 스타일링 | 순수 CSS + CSS 변수 토큰 (`app/globals.css`). 스타일링 라이브러리 없음 |
| 폰트 | Google Fonts Pretendard (400/500/600), `lang="ko"` |
| 린트 | `npm run lint` (oxlint) |
| 빌드 | `npm run build` (next build) |
| 테스트 | 테스트 스크립트 없음 |

### 린트 / 빌드 결과 (실행 확인 완료)
```
npm run lint  → Passed (1 warning: app/layout.jsx:3 react/only-export-components)
npm run build → Passed (3개 경로 정적 prerendering 성공)
```

### 현재 소스 파일
- `app/layout.jsx` (18줄) — 루트 레이아웃, 메타데이터
- `app/page.jsx` (510줄) — 모든 페이지 콘텐츠 (클라이언트 컴포넌트)
- `app/globals.css` (739줄) — 전역 스타일 및 토큰

---

## 2. 수정해야 할 사항 (발견 사항)

등급 순: HIGH > MEDIUM > LOW. 동일 등급 내에서는 도달 범위(한 번의 수정으로 고쳐지는 곳 수) 순.

| # | Severity | 도메인 | 위치 (`file:line`) | 현재 구현 | 수정 후 (After) | 우선순위 |
|---|----------|--------|-------------------|-----------|----------------|----------|
| 1 | **HIGH** | 접근성 + 모션 | `app/globals.css:265-325`, `app/globals.css:574-580`, `app/page.jsx:221-256` | `.highlight-word`·`.underline-word` 애니메이션, `.eng-card` 호버 트랜지션, 스크롤 트리거 순차 단어 애니메이션이 `prefers-reduced-motion`을 전혀 고려하지 않음 | 모든 이동·확대·블러·입장/퇴장 애니메이션을 `@media (prefers-reduced-motion: no-preference)`로 감싸고, 축약 모드에서는 opacity cross-fade로 대체 | 1 |
| 2 | **HIGH** | 접근성 | `app/globals.css:160-173` | `.nav-links a`에 `:focus-visible` 스타일이 없음. 키보드 Tab 이동 시 포커스 링이 표시되지 않음 | `.nav-links a`에 `.btn:focus-visible`과 동일한 2px 포커스 링 추가 | 2 |
| 3 | MEDIUM | 라이팅 | `app/page.jsx:445-447`, `app/page.jsx:474` | `"상세 보기"`, `"글 읽기 →"` 링크 텍스트가 목적지를 설명하지 않음. 두 개 이상이 한 페이지에 동일 텍스트로 반복됨 | 목적지 설명 텍스트 사용 (예: `"KIYO 프로젝트 상세 보기"`, `"엔지니어링 글 읽기"`) | 3 |
| 4 | MEDIUM | 라이팅 | `app/page.jsx:75`, `app/page.jsx:85`, `app/page.jsx:95` | `caseStudy: '#'` — 고장난/플레이스홀더 링크. `"상세 보기"` 버튼이 아무 데도 연결되지 않음 | 실제 URL 연결, 또는 미리보기 불가 시 링크 제거/비활성화 처리 | 4 |
| 5 | MEDIUM | 접근성 | `app/layout.jsx:10-18` | "Skip to content" 링크가 없음. 반복되는 헤더 네비게이션을 건너뛸 수단이 없음 | `<body>` 내 첫 포커스 가능 요소로 skip-to-content 링크 추가 | 5 |
| 6 | LOW | 레이아웃 | `app/globals.css:226` | `.hero { min-height: 100vh }` — 모바일 브라우저 주소 표시줄을 고려하지 않음 | `100dvh` 사용 | 6 |
| 7 | LOW | 레이아웃 | `app/globals.css:566`, `app/globals.css:706-708` | `.eng-grid { grid-template-columns: repeat(3, 1fr) }`가 480–768px 구간에서 3열을 유지해 좁은 뷰포트에서 카드가 압축됨 | 480–768px 구간에 2열 브레이크포인트 추가 또는 container query 적용 | 7 |
| 8 | LOW | UI | `app/globals.css:169-173` | 호버 스타일이 `@media (hover: hover)`로 감싸지지 않음. 터치 기기에서 호버가 탭 후 래치되어 "붙어 있는" 선택 상태로 읽힘 | `@media (hover: hover)`로 감싸기 | 8 |
| 9 | LOW | 타이포그래피/구조 | `app/page.jsx:345`, `app/page.jsx:357`, `app/page.jsx:399-408`, `app/page.jsx:434`, `app/page.jsx:480`, `app/page.jsx:488` | 인라인 `style`과 CSS 토큰이 혼용되어 유지보수성과 토큰 중심 일관성이 저하됨 | CSS 클래스와 CSS 변수 토큰으로 통합 | 9 |

### 린트 경고 (수정 권장, 강제 아님)
- `app/layout.jsx:3` — `react/only-export-components`: `metadata` 상수가 레이아웃 파일에서 export됨. Fast refresh만 작동하지 않음. 상수를 별도 파일로 분리하면 경고 제거.

---

## 3. 수정 우선순위 (권장 순서)

1. **HIGH 2건 먼저** — 키보드 사용자 접근성과 vestibular 사용자 안전과 직결됨.
2. **MEDIUM 3건** — 링크 목적지 명확화, 고장난 링크, skip-to-content. 사용자 혼란을 직접 방지.
3. **LOW 4건** — 모바일 뷰포트, 반응형 그리드, 호버 가드, 인라인 스타일 정리. 폴리시 수준.

---

## 4. 커밋 전 체크리스트

- [ ] `npm run lint` 통과 (경고는 의도된 것이라면 주석 문서화)
- [ ] `npm run build` 통과
- [ ] HIGH 등급 2건 모두 적용 및 재빌드 확인
- [ ] MEDIUM 등급 3건 모두 적용
- [ ] 키보드-only로 전체 플로우 완료 가능 확인 (Tab 순서, 포커스 링 visible)
- [ ] 브라우저에서 320px 너비, 200% 확대 시 클리핑/오버랩 확인 (자동화 환경 없으면 수동)
- [ ] `prefers-reduced-motion: reduce` 환경에서 애니메이션이 축약/정지되는지 확인
- [ ] 모든 외부 링크(`caseStudy`, GitHub, mailto 등)가 유효한 대상 연결

---

## 5. 미확인 항목 (Not verified)

브라우저 렌더링 환경이 없어 다음 항목은 소스 기반 선언값만으로 판정했으며, 실제 브라우저에서 재확인이 필요합니다:

- 포커스 링 시각적 표시 확인
- 320px 너비 리플로우 및 콘텐츠 클리핑 여부
- 200% 확대 시 텍스트/컨트롤 가시성
- `prefers-reduced-motion` 적용 애니메이션 동작
- 터치 기기 호버 래치 현상

---

## 6. 재사용 가능한 프로젝트 특성 (향후 작업 참조)

- 반경 `--radius: 0` (sharp 보더, 의도적 디자인 결정)
- 다크모드 없음 (단일 라이트 테마)
- 호버/포커스 스타일은 수동 CSS로 관리
- `100vh` 대신 `100dvh` 고려 필요 (모바일 주소 표시줄)
- 인라인 `style` 사용 패턴이 여러 곳에 존재 (토큰 기반 리팩토링 후보)
