---
name: "KIM CHANSOO Portfolio"
description: "사용자 승인 포트폴리오 홈 및 읽기 화면의 현행 시각 시스템"
colors:
  primary-accent: "#5447e5"
  accent-hover: "#4437ce"
  ink: "#1c2036"
  muted: "#545c73"
  paper: "#ffffff"
  line: "#e4e6ef"
  workflow-surface: "#f5f5ff"
  workflow-border: "#e1e0fb"
  node-border: "#dedcf6"
  project-violet: "#efeffb"
  project-green: "#eaf5ed"
  green-ink: "#266c4c"
  chip: "#f3f4f9"
  diagram-blue: "#edf2fb"
  diagram-slate: "#f0f3f9"
  contact-navy: "#20233b"
  contact-label: "#bdb7ff"
  outline-border: "#c6c9dd"
  phone-frame: "#20232a"
typography:
  display:
    fontFamily: "'Malgun Gothic', 'Segoe UI', 'Apple SD Gothic Neo', Arial, sans-serif"
    fontSize: "63px"
    fontWeight: 850
    lineHeight: 1.24
    letterSpacing: "-0.04em"
  section:
    fontFamily: "'Malgun Gothic', 'Segoe UI', 'Apple SD Gothic Neo', Arial, sans-serif"
    fontSize: "35px"
    fontWeight: 850
    lineHeight: 1.1
    letterSpacing: "-0.04em"
  subsection:
    fontFamily: "'Malgun Gothic', 'Segoe UI', 'Apple SD Gothic Neo', Arial, sans-serif"
    fontSize: "23px"
    fontWeight: 800
    lineHeight: 1.4
    letterSpacing: "-0.04em"
  projectTitle:
    fontFamily: "'Malgun Gothic', 'Segoe UI', 'Apple SD Gothic Neo', Arial, sans-serif"
    fontSize: "32px"
    fontWeight: 800
    lineHeight: 1.38
    letterSpacing: "-0.035em"
  articleTitle:
    fontFamily: "'Malgun Gothic', 'Segoe UI', 'Apple SD Gothic Neo', Arial, sans-serif"
    fontSize: "20px"
    fontWeight: 800
    lineHeight: 1.4
    letterSpacing: "-0.035em"
  lead:
    fontFamily: "'Malgun Gothic', 'Segoe UI', 'Apple SD Gothic Neo', Arial, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.82
  body:
    fontFamily: "'Malgun Gothic', 'Segoe UI', 'Apple SD Gothic Neo', Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "'Malgun Gothic', 'Segoe UI', 'Apple SD Gothic Neo', Arial, sans-serif"
    fontSize: "11px"
    fontWeight: 800
    lineHeight: 1.3
    letterSpacing: "0.16em"
  button:
    fontFamily: "'Malgun Gothic', 'Segoe UI', 'Apple SD Gothic Neo', Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 700
rounded:
  chip: "4px"
  button: "8px"
  step: "12px"
  article: "14px"
  project: "16px"
  contact: "20px"
  workflow: "24px"
  status: "100px"
spacing:
  chipGap: "6px"
  buttonGap: "8px"
  stepPadding: "15px"
  articleGap: "19px"
  sectionGap: "24px"
  workflowPadding: "28px"
  desktopGutter: "48px"
components:
  button-primary:
    backgroundColor: "{colors.primary-accent}"
    textColor: "{colors.paper}"
    rounded: "{rounded.button}"
    padding: "10px 19px"
    height: "44px"
    typography: "{typography.button}"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
  button-outline:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: "10px 19px"
    height: "44px"
    typography: "{typography.button}"
  workflow-step:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.step}"
    padding: "15px"
  project-stage-kiyo:
    backgroundColor: "{colors.project-violet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.project}"
    height: "303px"
  project-stage-priceview:
    backgroundColor: "{colors.project-green}"
    textColor: "{colors.ink}"
    rounded: "{rounded.project}"
    height: "303px"
  project-status:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.muted}"
    rounded: "{rounded.status}"
    padding: "5px 9px"
  tech-chip:
    backgroundColor: "{colors.chip}"
    textColor: "{colors.muted}"
    rounded: "{rounded.chip}"
    padding: "5px 8px"
  diagram-stage:
    backgroundColor: "{colors.workflow-surface}"
    textColor: "{colors.muted}"
    height: "132px"
  contact-panel:
    backgroundColor: "{colors.contact-navy}"
    textColor: "{colors.paper}"
    rounded: "{rounded.contact}"
    padding: "32px 36px"
---

# Design System: KIM CHANSOO Portfolio

## Overview
**Creative North Star: "실제 결과를 보여주는 작업 기록"** (승인된 표정과 사용자 피드백을 설명하는 기록용 이름)

2026-12-27 사용자 승인 메인 시안과 이후 수정에 근거한 현행 디자인의 정본이다. 실제 구현의 출처는 `app/home.css`, `app/_home-client.tsx`, `app/_components/icon.tsx`이며, 2026-12-28 실제 1440·768·390px 렌더로 확인했다. 첫 승인 시안은 편집 출발점일 뿐, 이후 사용자의 직접 피드백과 현재 화면이 우선한다. 2026-12-28 기준 `app/_components/docs.css` 및 공통 읽기 셸에도 같은 브랜드·색·글꼴·간격 규칙을 적용했다. 이력서는 웹 화면 팔레트·모바일 여백만 개선하고 기존 A4 인쇄의 글꼴과 치수를 유지한다.

실제 제품과 경력, 작업 방식을 증거와 함께 펼치는 차분한 인디고 작업 기록이다. 흰 공간, 네이비 글자, 한 가지 주요 강조색, 실제 제품 캡처를 사용한다. 하나의 화면을 과도한 장식 서체나 숫자로 꾸미지 않고, 제목과 기능을 명료하게 구분한다. 히어로의 한글 직함과 핵심 약속을 전면에, 곧바로 프로젝트 근거를 보여준다. 아래 제목은 짧은 명사형이 기본이고 연락 영역만 자연스러운 문장이다.

**Key Characteristics:**
- 흰 바탕과 잉크 네이비, 인디고를 중심으로 한 절제된 낮은 대비의 면 구획.
- 실제 제품 화면·경력·검증 방법이 시각적 주인공.
- PC·태블릿에서 두 열 균형, 모바일에서 정보 우선순위와 읽기 흐름 유지.
- 실제 동작과 정적인 시각 설명을 표현부터 구별.

## Colors
- **인디고 계열:** Primary/hover 토큰은 CTA, 실제 링크, 선택 또는 강조에 사용한다. workflow·diagram 면과 경계는 옅은 라벤더/슬레이트로 분리한다.
- **제품 보조색:** KIYO는 project-violet, 서울물가는 project-green 및 green-ink를 적용한다. 일반 텍스트와 버튼이 제품별로 과하게 바뀌지 않도록 한다.
- **중립 계열:** paper, ink, muted, line, chip은 배경·제목·본문·경계·태그의 명확한 역할을 가진다. Contact만 contact-navy로 구획하며 밝은 글자와 contact-label을 적용한다.
- **프레임:** outline-border는 보조 CTA, phone-frame은 실제 기기 시각화에만 쓴다.

**The Evidence Rule.** 보라색은 주요 행동·현재 위치·선택된 도식 텍스트를 강조하고, 녹색은 서울물가의 실제 제품 성격을 구별하는 보조 면에만 쓴다. 임의의 상태색을 새로 만들지 않고 상태를 한국어로 표시한다.

## Typography
- **글꼴:** 현 승인 홈의 실제 시스템 한글 글꼴은 'Malgun Gothic', 'Segoe UI', 'Apple SD Gothic Neo', Arial, sans-serif이다. 읽기 화면은 동일한 시스템 한글 글꼴, 이력서는 기존 Pretendard 포함 시스템 fallback 체계(인쇄 포함)를 유지하되 동작하지 않던 원격 폰트 요청은 제거한다. 새 폰트 다운로드를 승인한 것이 아니다.
- **Display:** 35–63px fluid, 850, 줄높이 1.24. Hero의 “문제를 정의하고, 끝까지 해결합니다.”에만 크게 사용하고 핵심 동사만 인디고. 639px 이하 31–46px.
- **Section / Subsection:** 큰 섹션 28–35px, 850, 1.1; 나란한 About/Experience 21–26px, desktop 23px, 800, 1.4. 프로젝트 제목 24–32px, 글 제목 20px.
- **본문:** Hero 도입 18px(1.82), 카드 설명 14px(1.7), 부가 정보 12–13px, 작은 표제 11px. 모바일 도입은 15px. 읽기 상세 본문 16px/모바일 15px, H2 23px/모바일 21px, H3 18px/모바일 17px. 도식 세부 설명 12px(넓은 도식 14px), 역할 매트릭스 본문 13px(넓은 화면 15px). 읽기 중심 상세에서는 작은 홈 요약 글씨를 본문 전체에 확대 적용하지 않는다.
- **라벨:** 의미 있는 영어 카테고리는 짧은 보조 라벨로만 쓰며, 실제 직함과 제목은 한글 우선이다. 불필요한 반복 영어 직함 금지.

**The Plain Headings Rule.** 개발 과정·프로젝트·개발 철학·실무 경력·개발 방식처럼 짧은 명사형으로 표제한다. Contact는 “함께 성장할 팀을 찾고 있습니다.”처럼 친근하고 자연스러운 문장이다. Hero의 기존 약속과 실제 글·제품 제목은 그대로 보존한다.

## Layout
- **공통 외곽:** 홈 container 1280px max-width, 양쪽 gutter clamp(20px, 3.35vw, 48px); tablet 24–34px, mobile 20px. 1440px에서 실 콘텐츠 폭 1184px/좌우 128px.
- **PC:** 헤더 76px + 1px 선, Hero 1.22:1 두 열(텍스트/개발 과정), 프로젝트 2열(21px gap), 개발 철학과 실무 경력 50:50(32–58px gap), 글 3열(19px gap). 순서/정렬이 의미를 강화하도록 한다. 헤더는 sticky, 링크 탐색은 실제 높이를 보정한다.
- **태블릿 640–1050px:** 프로젝트는 2열(16px gap), 768px 이상 Hero/철학·경력 2열. 640–767에서는 Hero와 철학·경력만 한 열로 하고 개발 단계는 4열이다. 글 카드는 그림 36%와 글 64%의 가로형 행 목록(15px gap).
- **모바일 ≤639px:** 헤더 브랜드와 5개 메뉴를 두 줄, 44px 메뉴 터치 타깃. Hero·프로젝트·철학·경력·글·연락은 한 열. 프로젝트 캡처와 소개는 작은 카드에서도 겹치지 않게 구성한다. 최소 320px 지원.
- **간격:** 큰 섹션 desktop 위 43px, 아래 49px 및 1px 선; 태블릿 위 33px, 아래 38px; 모바일 위 30px, 아래 35px. 같은 역할 항목은 수평선을 사용하고 불필요한 대형 카드 내부 공백을 피한다.
- **읽기·이력서:** 공통 1280px 외곽과 76px sticky 헤더, 데스크톱 218px 사이드바와 최대 780px 본문을 유지한다. 1050px 이하 사이드바는 44px 네이티브 disclosure로 접혀 태블릿·모바일 전체 본문 폭을 확보한다. 목록에는 동일 목록 사이드바를 반복하지 않는다. 글 목차는 실제 H2 anchor로 이동한다. 프로젝트 상세 대표 이미지와 캡처 패널은 최대 560px로 본문보다 작게 배치하며, 640px 미만 캡처 2열·359px 이하 180px 1열, 원본 열람 가능. 이력서는 웹 모바일 패딩 15–24px, 14px 본문; 기존 A4 2페이지·9pt를 유지하고 화면 전용 스타일만 변경한다.

## Elevation & Depth
흰 종이 위의 얇은 테두리와 옅은 면 구획이 기본이다. 카드 전체에 과한 그림자를 넣지 않는다. 현재 홈에서 실제 휴대폰 프레임에만 부드러운 `0 7px 18px #292b4920` 그림자를 사용해 이미지 깊이를 드러낸다. 의도적인 컬러 면 위 정적 도식은 별도 조작 컨트롤이 아니다.

**The Full Screenshot Rule.** 제품 증거 이미지는 실제 캡처의 내용 전체가 보이게 원본 비율과 contain으로 배치한다. 장식용 프레임보다 이미지 내용 우선. 휴대폰 캡처는 실제 이미지에 맞는 크기(780×1386, 1080×1920)를 명시하고 가로·세로 잘림을 방지한다.

## Shapes
기술 태그 4px, CTA 8px, 단계 12px, 글 카드 14px, 프로젝트 16px, Contact 20px, workflow 24px. 상태 배지는 100px 반경의 작은 라벨이다. 휴대폰은 2px의 얇은 외곽선, 13px(PC), 11px(태블릿), 9px(모바일) 모서리와 수직 정렬로 실제 화면에 집중하도록 한다. 접힌 모서리의 문서 아이콘은 이력서 보기 전용 의미다.

## Components
- **헤더와 내비게이션:** 흰 sticky 헤더에 브랜드명과 다섯 섹션 링크. 현재 위치와 hover는 인디고. 상단 이력서 버튼은 없음. 44px 높이, 모바일 두 줄.
- **CTA:** Primary는 인디고 채움과 흰 글자, Outline은 흰 면과 얇은 선, Contact는 흰 면과 네이비 글자. 44px 이상, focus-visible 2px accent와 3px offset. 링크는 내부 →, 외부 ↗, 이전 ←, 이력서는 문서 아이콘. 텍스트 링크는 hover underline.
- **개발 과정:** 라벤더 프레임과 실제 4단계 흰 카드. 1–4 Define·Build·Verify·Ship이 의미 있는 순서다. 마지막 설명은 “자동 배포와 운영 점검”; 하단 AI 협업은 실제 상세 글 링크.
- **프로젝트:** 실물 캡처와 요약이 결합된 2열 카드. 상태는 원본 데이터에서 한국어로 표시; 소개, 기술 태그, 상세→, 실제 외부 링크↗을 분리. 이미지 contain 및 원래 크기 메타데이터 보존.
- **개발 철학/실무 경력:** 목록 구분선과 번호 없는 평문 원칙 목록. 경력은 2px 세로 타임라인과 10px 점, 실제 회사·근무 기간·작업을 표시한다. 이력서 자세히 보기 문서 아이콘.
- **개발 방식:** 3개 글 카드. 상세 글과 동일한 관계를 축약한 미니 도식: 2021 직접 구현·전환기·2025 AI 협업의 시간축, 지식 획득·작업 위임·역량 확장의 세 갈래 및 상세와 공용 아이콘, 명세·구현·검증의 실제 회귀선. 순서가 아닌 유형에 화살표를 쓰지 않는다. 기존 라벤더·블루·슬레이트 보조색, PC 도식 높이 132px 및 태블릿·모바일 카드 구조 유지. 실제 글 읽기 링크는 카드 하단이며 제목·설명·공개 상태 보존.
- **Contact:** 네이비 패널에 한 줄 또는 자연스러운 문장 제목, 연락처·GitHub 실제 링크, 연락하기 CTA. 모바일은 한 열, 긴 주소는 자연스럽게 줄바꿈.
- **읽기 탐색:** 공유 브랜드와 두 목록 링크, 포트폴리오 복귀, 현재 위치, 이전/다음 링크. 제품 목록은 실제 대표 이미지·상태·기술·설명과 상세 링크; 상세 이미지에는 원본 새 탭 열람과 실제 캡션을 제공한다. 글 목록과 상세는 실제 원문의 진행 과정·독립 유형·검증 회귀 등만 간략 도식화하며, 순서가 아닌 세 가지 활용 방식에는 시간 화살표를 쓰지 않는다. 상세에는 실제 H2 목차를 둔다. 모바일 글 목록에서는 제목·설명을 도식보다 먼저 표시하고, 넓은 화면에서는 승인된 좌측 도식/우측 글 형태를 유지한다. 정적 도식의 역할 비교는 업무 영역을 세로 행, 개발자와 AI·시스템을 가로 2열로 배치한다. 상세에는 원문의 5개 업무 영역과 10개 설명을 모두 넣고 중복된 Markdown 표는 표시하지 않는다. 역할 면은 개발자 #ebe9fc/#4035b6, AI #e8edf6/#34435c, 일반 도식 배경 #f8f8fc 및 경계 #dedfed. 실제 이미지의 1024×500·780×1386 치수를 예약하여 느린 로드 중에도 비율과 배치를 보존한다.
- **접근성:** 본문 바로가기, 의미 있는 제목 구조, 키보드 탭 순서, 2px 포커스, motion-reduced, 이미지 alt 및 정적 도식 텍스트를 유지한다.

## Do's and Don'ts
### Do:
- **Do** 바탕·본문·인디고의 역할을 분리하고 실제 제품 컬러만 제한적으로 써서 구별한다.
- **Do** 기존 사실, 한국어 출시 상태(개발 중/출시), 프로젝트·글·경력 데이터와 공개 범위를 보존한다.
- **Do** 대등한 About/Experience 열은 상단 정렬과 50:50 폭을 맞추고, 좁은 화면에선 명확히 한 열로 전환한다.
- **Do** 내부 전진 링크는 →, 외부·새 탭·메일은 ↗, 뒤로 및 이전은 ←, 이력서 열람은 공용 문서 아이콘을 사용한다. 실제 인쇄 버튼은 이력서의 원래 행동대로 둔다.
- **Do** 실제 링크와 정적 도식을 구별하며 키보드 포커스, 본문 바로가기, 최소 44px 주요 터치 컨트롤, 모션 축소 지원, 실제 URL 및 스크롤 복원을 유지한다. 홈 섹션 이동 시 스크롤과 키보드 초점을 함께 목적지로 이동하고, 이력서는 핵심 역량·프로젝트·경력·보조 정보의 DOM 순서로 읽힌다.
- **Do** 개발 과정처럼 순서가 중요한 단계만 1~4를 사용하고 나머지 표제는 장식 번호 없이 정리한다.

### Don't:
- **Don't** 실제 콘텐츠를 증명하지 못하는 과장된 수치·상태·가짜 앱 캡처를 추가하지 않는다.
- **Don't** 01—04 같은 반복 번호, 프로젝트·섹션·개발 철학 장식 번호, 동일한 영문/한글 직함 중복, 기능 없는 CTA 모양을 되살리지 않는다.
- **Don't** 정적 도식에서 버튼형 색 채움·화면 이동처럼 보이는 가짜 제어를 사용하거나 회귀 화살표의 의미를 생략하지 않는다.
- **Don't** 실제 화면을 `object-fit: cover`나 임의의 종횡비로 잘라 내용을 없애지 않는다.
- **Don't** 이력서 링크를 상단 메뉴에 중복 배치하지 않는다. Hero와 경력 아래의 링크만 유지한다.
- **Don't** 새 홈의 모든 장식적 요소를 읽기 전용 상세나 인쇄 이력서에 기계적으로 복제하지 않는다. 콘텐츠 폭·가독성·A4 인쇄를 우선한다.


## 홈 성능 기준 (2026-12-31)

- 홈 App Router 서버 페이지는 카드에 실제 표시하는 프로젝트 요약과 공개 엔지니어링 글 첫 3개의 요약만 클라이언트 컴포넌트에 전송한다. Markdown/HTML/목차 등 상세 본문은 상세 경로에서만 렌더한다.
- 홈의 휴대폰 미리보기는 기존 카드 디자인과 비율을 유지하며 280/420px WebP srcset, 92~140px 표시 크기에 맞는 sizes 및 lazy/async decode를 사용한다. 상세 화면 기존 원본 PNG/원본 링크는 유지한다. 원본 화면 교체 시 홈 썸네일도 다시 생성한다.
- 현재 메뉴 상태는 네비게이션 내부에서만 갱신하며 일반 스크롤 중 섹션 DOM 위치를 다시 측정하지 않는다. ResizeObserver/창 크기 변경/글꼴 로드 시 위치 캐시를 갱신하고 requestAnimationFrame으로 스크롤 상태를 계산한다. 기존 해시 이동, 모바일/데스크톱 메뉴 강조, 동열 소개/경력 선호, 하단 연락하기, 키보드 및 상세→홈 스크롤 복귀를 보존한다.
