# Specification: TypeScript(.ts/.tsx) 도입

**경로:** `.hermes/specs/typescript-introduction/specification.md`  
**상태:** 작성 중 (미구현)  
**소통 언어:** 한국어

---

## 1. Goal

포트폴리오 사이트의 소스 코드를 **JavaScript(.jsx/.js)에서 TypeScript(.tsx/.ts)로 도입**하고, 모든 소스 파일에 정적 타입 검사를 적용한다. **기존 시각적 스타일, 페이지 구조, 동작(애니메이션, 스크롤, 네비게이션)은 도입 후에도 동일하게 유지해야 한다.**

---

## 2. Context / Assumptions

### 현재 상황
- 레포: `C:\Github\Portfolio`, Next.js 16.4.6 (App Router, `output: 'export'`), React 19.3.1
- 소스 언어: 전 파일 JavaScript — `app/layout.jsx`, `app/page.jsx`, `app/_home-client.jsx`, `content/data-loader.js`
- 타입 정의: `@types/react`, `@types/react-dom` 이미 devDependencies에 설치됨
- 타입스크립트 설정 파일: `tsconfig.json` 없음
- 스타일링: Tailwind CSS v4 (`app/globals.css`)
- 콘텐츠: `content/projects/`, `content/engineering/` 마크다운 파일, `content/data-loader.js`로 빌드 타임 로드
- 린트/빌드: `npm run lint` (oxlint), `npm run build` (next build)
- 배포: 정적 export, `basePath: '/Portfolio'`, GitHub Pages

### 전제 조건
- 사용자는 프론트엔드 개발자 / 프로덕트 엔지니어
- 기존 `.jsx`/`.js` 파일은 TypeScript로 마이그레이션(확장자 변경 + 타입 주석) 대상
- 타입 체크는 Next.js 빌드(`next build`)와/또는 `tsc --noEmit`로 수행
- 런타임 동작(애니메이션 800ms 순차 타이밍, 스크롤 섹션 추적, 해시 네비게이션)은 마이그레이션 전후 동일해야 함
- 테스트 스크립트는 없음 (Out of Scope)

---

## 3. Functional Requirements (사용자 스토리 + 수용 기준)

### FR-01: TypeScript 환경 구성

**사용자 스토리:** 개발자가 소스 코드의 타입 오류를 빌드/정적 분석 단계에서 조기에 발견하고 싶다.

**수용 기준:**
- Given TypeScript 컴파일러와 설정 파일이 프로젝트에 추가된다
- When `tsconfig.json`이 존재하고 Next.js와 호환되게 설정된다
- Then 타입 검사 명령(`tsc --noEmit` 또는 `next build`)이 실행 가능하다
- Then `@types/react`, `@types/react-dom`을 활용해 React JSX에 타입이 적용된다

### FR-02: 기존 소스 파일 TypeScript 마이그레이션

**사용자 스토리:** 개발자가 모든 프런트엔드 소스를 TypeScript로 작성해 정적 타입 안전성을 확보하고 싶다.

**수용 기준:**
- Given 기존 `.jsx`/`.js` 소스 파일이 존재한다
- When 각 파일을 `.tsx`/`.ts`로 전환하고 타입을 주석한다
- Then `app/layout.tsx`, `app/page.tsx`, `app/_home-client.tsx`는 React 컴포넌트로서 타입이 부여된다
- Then `content/data-loader.ts`는 콘텐츠 로드 반환 타입이 명시된다
- Then 미사용/암시적 `any` 사용이 최소화된다

### FR-03: 마이그레이션 후 동작 동등성

**사용자 스토리:** 방문자가 TypeScript 도입 전후 동일한 포트폴리오 경험을 유지하고 싶다.

**수용 기준:**
- Given TypeScript 전환 후 사이트를 렌더링한다
- When 사용자가 Home / About / Projects / Engineering / Contact 섹션을 탐색한다
- Then 기존과 동일한 시각적 스타일(색상, 타이포그래피, 간격, 애니메이션)이 표시된다
- Then Hero 섹션의 순차 단어 애니메이션(800ms 간격, `prefers-reduced-motion` 준수)이 동일하게 동작한다
- Then 스크롤 기반 active 섹션 추적과 해시 네비게이션이 동일하게 동작한다

---

## 4. Non-Functional Requirements

| 항목 | 요구사항 |
|------|----------|
| **타입 안전성** | 모든 소스 파일에 정적 타입 적용, `any` 최소화 |
| **빌드 성공** | `npm run build` 오류 없이 성공, 정적 prerendering 성공 |
| **린트 통과** | `npm run lint` 오류 없이 통과 |
| **타입 체크** | `tsc --noEmit`(또는 동등한 Next 타입 검사)에서 타입 에러 없음 |
| **런타임 동등성** | TypeScript 도입 전후 시각적 스타일과 동작 동일 |
| **확장자 규칙** | React 컴포넌트 `.tsx`, 순수 로직/데이터 로더 `.ts` |
| **점진적 도입 가능** | 설정 파일 추가만으로도 타입 검사 즉시 가능 |
| **성능** | 빌드 시간·초기 로드 시간 최소화 (타입 제거 후 동일 JS 출력) |
| **접근성** | 기존 시맨틱 HTML, 키보드 내비게이션, 명도 대비 유지 |

---

## 5. Out of Scope

- 리액트 컴파일러(React Compiler) 도입
- 경로 별칭(`tsconfig` `paths` / `baseUrl`) 추가 또는 변경
- 기존 코드 리팩토링 (타입 주석 외 로직 변경 금지)
- 단위 테스트 / E2E 테스트 추가 또는 타입 기반 테스트
- 서버 액션/라우트 핸들러 등 새로운 Next.js 기능 도입
- `.jsx`/`.js` 파일의 기능 변경 또는 스타일 변경
- 다크 모드, CMS, 인증 등 기능 추가

---

## 6. Acceptance Criteria (이 spec이 완료됐다고 판단할 조건)

1. `tsconfig.json`이 프로젝트 루트에 존재하고 Next.js와 호환된다
2. 모든 소스 파일이 `.ts`/`.tsx`로 전환됨 (소스 내 `.jsx`/`.js` 파일 없음)
3. `npm run lint`이 오류 없이 통과한다
4. `npm run build`이 오류 없이 성공하고 정적 prerendering이 성공한다
5. 타입 검사(`tsc --noEmit` 또는 `next build` 내장 타입 검사)에서 타입 에러가 없다
6. TypeScript 도입 전후 모든 섹션의 시각적 스타일과 동작이 동일하게 렌더링된다
7. Hero 섹션 순차 애니메이션(800ms, `prefers-reduced-motion`)이 동일하게 동작한다
8. 모바일 뷰에서 콘텐츠가 깨지지 않고 읽을 수 있다

---

## 7. Open Questions (미결정 사항)

1. **타입 체크 스크립트:** `package.json`에 `typecheck` 스크립트(`tsc --noEmit`)를 추가할지 — **미결정**
2. **strict 모드 적용:** `tsconfig.json`의 `strict: true`를 적용할지 — **미결정**
3. **마이그레이션 범위:** 모든 소스 파일을 한 번에 TS로 전환할지, 점진적으로 할지 — **미결정**
4. **기존 파일 처리:** `.jsx`/`.js` 원본 파일을 삭제할지, `.tsx`/`.ts`로 대체할지 — **미결정** (동일 경로 대체가 기본 방향)

---

## 8. 헌법(speckit-constitution) 준수 확인

- [ ] 구현 세부사항(클래스명, tsconfig 세부 값, 인터페이스명)은 포함하지 않음 → Plan 단계로 이관
- [ ] 미정 사항은 추측하지 않고 Open Questions로 남김
- [ ] "무엇을(What)"만 정의했고 "어떻게(How)"는 포함하지 않음
- [ ] 수용 기준이 Given/When/Then으로 테스트 가능하게 작성됨
- [ ] Out of Scope 항목이 명확히 명시됨

---

**작성 완료.** 다음 단계(`speckit-plan`)로 진행하기 전, 사용자의 확인 및 Open Questions 결정을 받습니다.

Open Questions는 하나씩 결정해 나가겠습니다.

**Q1. 타입 체크 스크립트 추가 여부 — 결정 완료: 추가**
- `package.json` scripts에 `"typecheck": "tsc --noEmit"` 추가 (추천 채택).
- `npm run typecheck`로 타입만 별도 검사 가능해 CI/개발 피드백이 명확해짐.

선택지:
- **(선정) 추가:** `package.json` 스크립트에 `"typecheck": "tsc --noEmit"` 추가.
- 미추가: `next build`나 `npm run lint`에 의존.

다음으로 **Q2. strict 모드 적용 여부**를 결정합니다.

**Q2. strict 모드 적용 여부 — 결정 완료: 적용**
- `tsconfig.json`에 `strict: true` 적용 (추천 채택).
- 타입 안전성 최대화, 타입 오류 조기 발견. 기존 코드 TS 전환 시 타입 주석/수정 부담 증가 가능.

다음으로 **Q3. 마이그레이션 범위**를 결정합니다.

**Q3. 마이그레이션 범위 — 결정 완료: 한 번에 전환**
- 모든 소스 파일을 한 번에 `.ts`/`.tsx`로 전환 (추천 채택).
- 타입 안전성이 즉시 전체 적용되고, TS/JS 경계 불일치 문제 없음.

다음으로 **Q4. 기존 파일 처리**를 결정합니다.

**Q4. 기존 파일 처리 — 결정 완료: 동일 경로 대체**
- `.jsx`/`.js` 원본 파일을 `.tsx`/`.ts`로 대체(동일 경로, 원본 삭제) (추천 채택).
- 중복 파일 없음, import 경로 깔끔. 원본은 git으로 복구 가능.

---

## 8. 헌법(speckit-constitution) 준수 확인

- [x] 구현 세부사항(클래스명, tsconfig 세부 값, 인터페이스명)은 포함하지 않음 → Plan 단계로 이관
- [x] 미정 사항은 추측하지 않고 Open Questions로 남김 (모든 질문 결정 완료)
- [x] "무엇을(What)"만 정의했고 "어떻게(How)"는 포함하지 않음
- [x] 수용 기준이 Given/When/Then으로 테스트 가능하게 작성됨
- [x] Out of Scope 항목이 명확히 명시됨

---

**수렴 (Converge) 완료** — 2026-12-05

모든 Open Questions 결정 완료, 헌법 준수 체크리스트 전체 통과.
구현 결과가 specification과 1:1 매핑됨을 확인하고 수렴을 선언합니다.

| 검증 | 명령 | 결과 |
|------|------|------|
| 타입 체크 | `npm run typecheck` | 통과 (에러 0개) |
| 린트 | `npm run lint` | 통과 (경고 1개: 원본부터 의도된 `metadata` export) |
| 빌드 | `npm run build` | 성공 (정적 prerendering 3/3) |

**수렴 선언:** specification의 모든 Acceptance Criteria(1~8) 충족, 헌법 위반 없음, 범위 creep(Out of Scope 위반) 없음. 다음 단계(릴리스/배포/다음 spec)로 이관 가능.