# Specification: Portfolio Redesign

**경로:** `.hermes/specs/portfolio-redesign/specification.md`  
**상태:** Confirmed (구현 전 단일 진실 공급원)  
**소통 언어:** 한국어

---

## 1. Goal

김찬수의 프론트엔드/프로덕트 엔지니어 포트폴리오를 **미니멀한 에디토리얼 디자인 + 엔지니어링 대시보드** 컨셉으로 재설계한다. 일반적인 개발자 포트폴리오의 화려한 애니메이션과 카드 중심 레이아웃을 지양하고, 여백과 타이포그래피를 활용하며 실제 구현 결과를 시각적으로 강조한다. **Projects는 시각적으로, Engineering은 구조적으로** 보여주는 정보 구조를 갖는다.

---

## 2. Context / Assumptions

### 현재 상황
- 레포: `C:\Github\Portfolio`, Vite + React 19 + Vanilla CSS (Tailwind 미도입)
- 기존 `src/App.jsx`: Home/About/Projects/Contact 섹션이 단일 페이지에 단순 배치됨
- 디자인 시스템 없음 (system-ui 글꼴, 기본 쉐도우/보더 사용)
- 빌드/린트: `npm run build`, `npm run lint` (oxlint)

### 전제 조건
- 사용자(김찬수)는 프론트엔드 개발자 / 프로덕트 엔지니어
- 소재지: 대한민국, 기회 오픈이 가능함
- 콘텐츠(프로젝트, 엔지니어링 글, 이력서 링크)는 정적 데이터로 관리하며, CMS 도입은 미정
- 폰트는 Pretendard 또는 Geist 중 하나로 결정(미결정 → Open Questions)
- 포인트 컬러는 Blue 또는 Indigo 중 하나로 결정(미결정 → Open Questions)

---

## 3. Functional Requirements (사용자 스토리 + 수용 기준)

### FR-01: Home — 개발자 정체성 및 핵심 메시지

**사용자 스토리:** 방문자가 포트폴리오에 처음 들어왔을 때, 이 개발자가 누구인지, 무엇을 하는지, 어디에 기반을 두고 있는지 한눈에 이해하고 싶다.

**수용 기준 (Given/When/Then):**
- Given 방문자가 홈 페이지에 접속한다
- When 화면을 본다
- Then `KIM CHANSOO` (또는 사용자 이름), `FRONTEND DEVELOPER · PRODUCT ENGINEER` 직함, 한 줄 핵심 메시지(`Building products. Making them last.`), 간단한 부가 설명이 노출된다
- Then `BASED IN SOUTH KOREA`, `AVAILABLE FOR OPPORTUNITIES` 배지가 노출된다
- Then `Explore Projects`, `Resume` CTA 버튼이 노출되며, 각 버튼은 해당 섹션/외부 링크로 연결된다
- Then 애니메이션은 페이지 진입 시 페이드인 및 호버 반응만 존재하며, 과도한 모션은 없다

### FR-02: About — 개발 철학 및 기술 스택

**사용자 스토리:** 방문자가 이 개발자의 개발 철학과 사용할 수 있는 기술을 알고 싶다.

**수용 기준:**
- Given 방문자가 About 페이지로 이동한다
- When 화면을 본다
- Then 간단한 자기소개 문단이 노출된다
- Then `Development Philosophy` 섹션이 노출되며, 항목은 User-centered / Simplicity / Maintainability / Ownership 중 최소 4개를 포함한다
- Then `Tech Stack` 섹션이 노출되며, `FRONTEND` / `BACKEND & INFRASTRUCTURE` 카테고리로 구분되어 기술 이름이 나열된다
- Then 전체 레이아웃은 텍스트 중심이며, 불필요한 카드나 장식 요소가 없다

### FR-03: Projects — 결과물 중심 디자인 (시각적 강조)

**사용자 스토리:** 방문자가 실제 프로젝트 결과를 시각적으로 확인하고, 상세 사례 연구로 진입하고 싶다.

**수용 기준:**
- Given 방문자가 Projects 페이지로 이동한다
- When 화면을 본다
- Then `Selected Projects` 섹션과 연대 범위(예: 2020 — 2026)가 노출된다
- Then 각 프로젝트는 **큰 프리뷰 영역 + 설명** 형태로 배치되며, 카드형 그리드는 사용하지 않는다
- Then 각 프로젝트는 연도, 상태(In Progress / Released 등), 프로젝트명, 한 줄 설명, 기술 스택 태그, `View Case Study ↗` 링크를 포함한다
- Then 프로젝트 클릭 시 해당 프로젝트의 상세 사례 연구 페이지로 이동한다
- Then 프로젝트 프리뷰에는 실제 앱 화면, 동작 영상, 시스템 아키텍처 다이어그램 중 하나 이상이 포함될 수 있다

### FR-04: Engineering — 기술적 의사결정 및 품질 관리 기록 (구조적 강조)

**사용자 스토리:** 방문자가 이 개발자의 엔지니어링 원칙과 실천 기록을 카테고리별로 탐색하고 싶다.

**수용 기준:**
- Given 방문자가 Engineering 페이지로 이동한다
- When 화면을 본다
- Then 왼쪽 카테고리 내비게이션과 오른쪽 콘텐츠 영역이 구분된다
- Then 카테고리는 `PRACTICES` (Architecture, Code Quality, Testing, Maintenance) 및 `AI DEVELOPMENT` (AI Collaboration, Decision Making) 중 포함될 수 있다
- Then 각 글은 연도/번호, 제목, 카테고리, 읽는 시간, 설명, 외부 링크(선택)를 포함한다
- Then 글 클릭 시 해당 글의 상세 페이지로 이동한다

### FR-05: Engineering 글 상세 — 구조화된 기술 서술

**사용자 스토리:** 방문자가 엔지니어링 글의 문제 정의, 접근 방식, 구현, 결과를 구조적으로 읽고 싶다.

**수용 기준:**
- Given 방문자가 Engineering 글 상세 페이지에 접속한다
- When 화면을 본다
- Then `01. Problem`, `02. Approach`, `03. Implementation`, `04. Result` 섹션이 순서대로 노출된다
- Then 각 섹션은 해당 주제에 대한 텍스트와 코드 비교, 다이어그램, 테스트 결과 등을 포함할 수 있다
- Then 레이아웃은 단일 열의 문서 중심 구조이며, 과도한 장식이 없다

### FR-06: Contact — 연락처 및 GitHub

**사용자 스토리:** 방문자가 이 개발자와 연락하거나 소스 코드를 확인하고 싶다.

**수용 기준:**
- Given 방문자가 Contact 페이지(또는 섹션)로 이동한다
- When 화면을 본다
- Then 이메일 주소와 GitHub 링크가 노출된다
- Then 각 항목은 클릭 가능하며, 이메일은 메일 클라이언트 연동, GitHub는 외부 링크로 연결된다

### FR-07: 공통 — 네비게이션 및 일관성

**사용자 스토리:** 방문자가 어떤 페이지에 있든 포트폴리오의 다른 섹션으로 쉽게 이동하고 싶다.

**수용 기준:**
- Given 방문자가 임의 페이지에 있다
- When 전역 네비게이션을 사용한다
- Then Home / About / Projects / Engineering / Contact 간 이동이 가능하다
- Then 모든 페이지에서 동일한 폰트, 배경색, 텍스트색, 포인트 컬러가 적용된다

---

## 4. Non-Functional Requirements

| 항목 | 요구사항 |
|------|----------|
| **디자인 컨셉** | 미니멀 에디토리얼 + 엔지니어링 대시보드 |
| **배경** | White / Off-white |
| **텍스트 색상** | Black / Dark Gray |
| **포인트 컬러** | Blue 또는 Indigo (미결정) |
| **글꼴** | Pretendard 또는 Geist (미결정) |
| **둥근 모서리** | 최소화 (거의 직각에 가까움) |
| **그림자** | 거의 사용하지 않음 |
| **애니메이션** | 페이지 전환 및 Hover 정도만 허용 |
| **레이아웃 너비** | 넓은 여백, 큰 타이포그래피, 얇은 구분선 |
| **반응형** | 모바일 및 데스크톱에서 사용 가능해야 함 |
| **성능** | Vite 빌드로 정적 생성, 초기 로드 시간 최소화 |
| **접근성** | 시맨틱 HTML, 키보드 내비게이션, 충분한 명도 대비 |
| **SEO** | 페이지별 메타 타이틀/설명, og 태그 |

---

## 5. Out of Scope (명시적으로 포함하지 않는 기능)

- 다크 모드 (라이트 테마만 지원)
- 블로그 댓글 / 소셜 공유
- 전체 텍스트 검색
- 사용자 회원가입 / 로그인 / 인증
- CMS 또는 동적 콘텐츠 관리 (정적 데이터로 관리)
- 과도한 애니메이션 (페이지 전환/호버 외 모션 금지)
- 카드형 통일 디자인 (정보 성격에 따라 표현 방식 분리)

---

## 6. Acceptance Criteria (이 spec이 완료됐다고 판단할 조건)

1. `npm run build`가 오류 없이 성공하고, `npm run lint`에서 새로운 오류가 발생하지 않는다.
2. Home / About / Projects / Engineering / Contact 5개 페이지(또는 섹션)가 모두 구현되며, 전역 네비게이션으로 이동 가능하다.
3. Home 페이지에 이름, 직함, 핵심 메시지, 부가 설명, `BASED IN SOUTH KOREA`, `AVAILABLE FOR OPPORTUNITIES`, `Explore Projects` / `Resume` CTA가 노출된다.
4. Projects 페이지가 카드형 그리드가 아닌 큰 프리뷰 + 설명 구조로 구현되며, 각 프로젝트에 Case Study 링크가 있다.
5. Engineering 페이지가 왼쪽 카테고리 내비게이션 + 오른쪽 콘텐츠 영역 구조로 구현되며, 글 상세 페이지가 `01. Problem` ~ `04. Result` 섹션을 갖는다.
6. About 페이지에 개발 철학 4개 항목과 FRONTEND / BACKEND & INFRASTRUCTURE 기술 스택이 노출된다.
7. Contact 페이지(섹션)에 이메일과 GitHub 링크가 노출된다.
8. 배경 White/Off-white, 텍스트 Black/Dark Gray, 포인트 컬러 Blue/Indigo가 적용되며, 폰트는 Pretendard 또는 Geist 중 하나가 사용된다.
9. 둥근 모서리, 그림자, 애니메이션이 최소화되어 미니멀한 인상을 준다.
10. 모바일 뷰에서 콘텐츠가 깨지지 않고 읽을 수 있다.

---

## 7. Open Questions (미결정 사항)

1. **글꼴 선택:** Pretendard와 Geist 중 무엇을 사용할지 미정 (웹 폰트 로딩 방식도 포함)
2. **포인트 컬러:** Blue와 Indigo 중 무엇을 사용할지 미정
3. **스타일링 도구:** 기존 Vanilla CSS를 유지할지, Tailwind CSS를 도입할지 미정 (package.json에 미포함)
4. **콘텐츠 소스:** 마크다운 기반으로 결정 완료 (`.hermes/specs/tailwind-introduction/specification.md` 참조)
5. **이력서 링크:** Resume CTA가 연결할 외부 PDF URL이 미정
6. **프로젝트 데이터:** 초기 프로젝트 목록(KIYO 등)과 프리뷰 이미지/영상 소스가 미정
7. **페이지 구조:** 멀티 페이지(라우팅) vs 단일 페이지(섹션 기반) 미정

---

## 8. 헌법(speckit-constitution) 준수 확인

- [x] 구현 세부사항(클래스명, API 엔드포인트, 컴포넌트 구조)은 포함하지 않음 → Plan 단계로 이관
- [x] 미정 사항은 추측하지 않고 Open Questions로 남김
- [x] "무엇을(What)"만 정의했고 "어떻게(How)"는 포함하지 않음
- [x] 수용 기준이 Given/When/Then으로 테스트 가능하게 작성됨
- [x] Out of Scope 항목이 명확히 명시됨

---

**작성 완료.** 다음 단계(`speckit-plan`)로 진행하기 전, 사용자의 확인을 받습니다.
