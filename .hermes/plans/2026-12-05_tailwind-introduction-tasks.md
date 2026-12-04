# 작업 분해: Tailwind CSS v4 도입 및 콘텐츠 소스 마크다운 전환

- 기반 plan: `.hermes/plans/2026-12-05_tailwind-introduction.md`
- 기반 spec: `.hermes/specs/tailwind-introduction/specification.md`
- 상태: 구현 완료 (모든 태스크 완료)

---

## Phase 1: Tailwind v4 도입 및 스타일 동등성 확보

### T1. tailwindcss v4 설치
- `npm install tailwindcss@latest` 실행 (최신 스탠다드 버전, v4)
- `package.json` dependencies에 `tailwindcss` 추가 확인
- 의존성: 없음
- 완료 조건: `npm install` 성공, `node_modules/.package-lock.json`에 tailwindcss v4 기록됨

### T2. globals.css에 `@import "tailwindcss"` 추가
- 기존 `@import url('https://fonts.googleapis.com/css2?family=Pretendard...')` 유지 (줄 1)
- `@import "tailwindcss"` 추가 (CSS-first, v4 표준)
- 기존 CSS 변수 토큰(`--text`, `--accent`, `--space-*`, `--radius`, `--border` 등) 유지
- 의존성: T1
- 완료 조건: globals.css 상단에 두 개의 @import가 나란히 존재

### T3. Tailwind 설정 토큰 매핑 (기존 디자인 토큰과 동일)
- `tailwindcss` v4는 CSS 변수 기반 설정: `@theme` 블록 또는 CSS 변수로 기존 토큰 매핑
- `--accent: #4f46e5` → Tailwind 색상 토큰 매핑
- `--space-*` 간격 토큰 매핑
- `--radius: 0` (sharp 보더) 매핑
- 의존성: T2
- 완료 조건: 기존 CSS 변수 값과 Tailwind 토큰 값이 동일

### T4. NavBar 컴포넌트 Tailwind 클래스 적용
- `app/page.jsx` NavBar 함수: `.nav-bar`, `.brand`, `.nav-links`, `.nav-links a`, `.active`, `:focus-visible` → Tailwind 유틸리티 클래스
- 호버/포커스 스타일 (`@media (hover: hover)`, `:focus-visible` outline) 유지
- 의존성: T3
- 완료 조건: NavBar 렌더링 결과가 기존과 시각적으로 동일

### T5. Hero 섹션 Tailwind 클래스 적용
- `.hero`, `.hero-inner`, `.hero-name`, `.hero-role`, `.hero-tagline`, `.hero-desc`, `.hero-cta`, `.hero-meta` → Tailwind 클래스
- `.highlight-word`, `.underline-word` 애니메이션 (`prefers-reduced-motion: no-preference` 래핑) 유지
- `min-height: 100dvh` 유지
- 의존성: T3
- 완료 조건: Hero 섹션 시각 동등성 확인

### T6. About 섹션 Tailwind 클래스 적용
- `.section-header`, `.section-eyebrow`, `.section-title`, `.section-desc` → Tailwind 클래스
- `.philosophy-list`, `.philosophy-item`, `.stack-group`, `.stack-item`, `.stack-tags`, `.stack-tag` → Tailwind 클래스
- 의존성: T3
- 완료 조건: About 섹션 시각 동등성 확인

### T7. Experience 섹션 Tailwind 클래스 적용
- `.experience-item`, `.experience-header`, `.experience-company`, `.experience-role`, `.experience-project-list` → Tailwind 클래스
- 의존성: T3
- 완료 조건: Experience 섹션 시각 동등성 확인

### T8. Works/Projects 섹션 Tailwind 클래스 적용
- `.projects-header`, `.projects-range`, `.project-item`, `.project-meta`, `.project-number`, `.project-status`, `.project-title`, `.project-desc`, `.project-tech`, `.tech-chip`, `.project-actions`, `.project-preview`, `.project-preview-placeholder` → Tailwind 클래스
- 의존성: T3
- 완료 조건: Works 섹션 시각 동등성 확인

### T9. Engineering 섹션 Tailwind 클래스 적용
- `.eng-grid`, `.eng-card`, `.eng-category`, `.eng-card h3`, `.eng-card p`, `.read-time`, `.read-link` → Tailwind 클래스
- `@media (hover: hover)` 호버 스타일 유지
- 의존성: T3
- 완료 조건: Engineering 섹션 시각 동등성 확인

### T10. Contact 섹션 및 Footer Tailwind 클래스 적용
- `.contact-content`, `.contact-intro`, `.contact-list`, `.contact-item`, `.footer` → Tailwind 클래스
- 의존성: T3
- 완료 조건: Contact/Fotter 섹션 시각 동등성 확인

### T11. 유틸리티 클래스 정리 및 인라인 style 제거
- `.section-padding`, `.flex-column-gap-16`, `.flex-baseline-gap-4-wrap` 등 유틸리티 클래스를 Tailwind 유틸리티로 대체 또는 정리
- `app/page.jsx` 내 잔여 인라인 `style` 제거
- 의존성: T4~T10
- 완료 조건: 인라인 style 전무, 유틸리티 클래스 일관화

### T12. 빌드/린트 검증 (스타일 단계)
- `npm run lint` 통과 (경고는 의도된 것이라면 주석 문서화)
- `npm run build` 통과 (정적 prerendering 3개 경로)
- 의존성: T11
- 완료 조건: lint/build 모두 성공

---

## Phase 2: 콘텐츠 소스 마크다운 전환

### T13. 콘텐츠 디렉토리 구조 결정 및 생성
- `content/projects/`, `content/engineering/` 디렉토리 생성
- 파일 네이밍 컨벤션 결정 (예: `01-kiyo.md`, `02-side-project.md`, `01-designing-for-maintainability.md`)
- 의존성: 없음
- 완료 조건: 디렉토리 구조 확정 및 빈 디렉토리 생성

### T14. 프로젝트 마크다운 파일 생성 (3개)
- `content/projects/01-kiyo.md`: KIYO — Offline Password Manager (프런트매터 + 본문)
- `content/projects/02-side-project.md`: Side Project Name
- `content/projects/03-another-project.md`: Another Project
- 프런트매터: number, year, status, title, desc, tech[], preview, caseStudy
- 의존성: T13
- 완료 조건: 3개 마크다운 파일 생성

### T15. 엔지니어링 글 마크다운 파일 생성 (3개)
- `content/engineering/01-designing-for-maintainability.md`
- `content/engineering/02-testing-beyond-implementation.md`
- `content/engineering/03-taking-ownership-of-ai-generated-code.md`
- 프런트매터: number, category, title, desc, readTime, link, sections[] (problem/approach/implementation/result)
- 의존성: T13
- 완료 조건: 3개 마크다운 파일 생성

### T16. 마크다운 파싱 라이브러리 선택 및 설치
- 빌드 타임 정적 생성을 위한 라이브러리 조사 및 설치 (예: gray-matter + remark, 또는 v4 환경에 적합한 대안)
- `package.json`에 의존성 추가
- 의존성: T13
- 완료 조건: 파싱 라이브러리 설치 및 import 가능

### T17. 마크다운 로드 로직 구현 (빌드 타임)
- `content/` 디렉토리에서 마크다운 파일 읽기, 프런트매터 파싱, 본문 추출
- `app/page.jsx`에서 하드코딩된 PROJECTS/ENGINEERING_ARTICLES 상수를 마크다운 기반 데이터로 대체
- 빌드 타임 정적 생성(SSG)으로 마크다운 로드
- 의존성: T14, T15, T16
- 완료 조건: 마크다운 데이터가 페이지에 주입됨

### T18. Engineering 글 상세 페이지 마크다운 연동
- `01. Problem` ~ `04. Result` 섹션을 마크다운 본문에서 파싱해 렌더링
- 단일 열 문서 중심 구조 유지
- 의존성: T17
- 완료 조건: Engineering 상세 페이지 4개 섹션 정상 렌더링

### T19. 최종 빌드/린트 검증 (전체)
- `npm run lint` 통과
- `npm run build` 통과
- 의존성: T18
- 완료 조건: lint/build 모두 성공

### T20. 시각 동등성 수동 비교 (Tailwind 도입 전후)
- 색상 (Indigo #4f46e5, 텍스트 #11181a 등), 폰트 (Pretendard), 간격, 애니메이션, 반응형(768px/480px) 비교
- `prefers-reduced-motion: reduce` 애니메이션 축약 확인
- 모바일 320px, 200% 확대 클리핑 확인
- 의존성: T19
- 완료 조건: 시각적 회귀 없음 확인

---

## 의존성 요약

```
T1 → T2 → T3 → T4 → T5 → T6 → T7 → T8 → T9 → T10 → T11 → T12
T13 → T14 → T16 → T17 → T18 → T19 → T20
T15 → T17 (병행)
T12 → T13 (스타일 도입 완료 후 콘텐츠 전환)
```

구현을 시작합니다.