/**
 * 이력서(/resume) 내용.
 *
 * 노션 없이 이 파일만 고치면 이력서 페이지가 바뀐다.
 * - 아직 채우지 않은 칸은 todo('설명')으로 두면 화면과 인쇄물에 점선 상자로 표시된다.
 * - 항목을 빼고 싶으면 배열에서 지우면 되고, 빈 배열인 섹션은 화면에 나오지 않는다.
 * - 경력(EXPERIENCE)은 홈 화면 경력 섹션과 같은 데이터를 쓴다.
 */

/** 아직 채우지 않은 칸. 화면에는 점선 상자로 보인다. */
export interface Todo {
  todo: string
}

export type Text = string | Todo

export const todo = (hint: string): Todo => ({ todo: hint })

export const isTodo = (value: Text): value is Todo => typeof value !== 'string'

// ── 경력 ────────────────────────────────────────────────

export interface ProjectDetail {
  name: string
  period: string
  details: string[]
}

export interface ExperienceEntry {
  company: string
  period: string
  role: string
  projects: ProjectDetail[]
}

export const EXPERIENCE: ExperienceEntry[] = [
  {
    company: '주식회사 스다',
    period: '2021.04 - 2021.12 (9개월)',
    role: '정규직 프론트엔드 개발 주임',
    projects: [
      {
        name: '대한체육회 체육단체 혁신평가 결과조회 개발',
        period: '2021.07 - 2021.09',
        details: [
          'Chart.js를 활용한 평가 결과 데이터 시각화 및 다양한 유형의 그래프 및 애니메이션 구현',
          '서비스 디자인 요구사항에 맞춰 그래프 스타일 및 표현 방식 커스터마이징',
          'A4 출력 환경에 최적화된 인쇄 페이지 구현 및 브라우저 인쇄 기능 연동',
        ],
      },
      {
        name: '이천선수촌 숙소배정 시스템 개발',
        period: '2021.04 - 2021.06',
        details: [
          '날짜·객실·침대 기반의 장기 숙박 예약 현황 그리드 UI 개발',
          '기간 및 침대별 다중 선택을 통한 유연한 숙소 배정 기능 구현',
          '예약 불가 구간을 고려한 숙박 기간 분할 및 복수 침대 배정 지원',
        ],
      },
    ],
  },
  {
    company: '(주)위드라인',
    period: '2020.03 - 2021.04 (1년 2개월)',
    role: '정규직 프론트엔드 개발 주임',
    projects: [
      {
        name: '스포츠다이어리 앱 - 대한유도회 실시간 경기영상 조회 기능 추가',
        period: '2021.03 - 2021.03',
        details: [
          'YouTube API를 활용한 실시간 경기 영상 스트리밍 연동',
          '경기 진행 시간과 영상 재생 시간 간의 차이를 초 단위로 동기화하는 기능 구현',
        ],
      },
      {
        name: '한체대 경기력 향상 통합관리 시스템 개발',
        period: '2020.08 - 2021.03',
        details: [
          '종목별 훈련 일정, 식단 등 통합 관리 시스템의 다수 업무 화면 개발',
          '다양한 관리 기능과 데이터 구조에 맞춘 UI 및 사용자 인터페이스 구현',
          '주요 관리 정보를 모바일 환경에서도 조회할 수 있는 반응형 모바일 사이트 개발',
        ],
      },
    ],
  },
]

// ── 이력서 본문 ─────────────────────────────────────────

export interface LabeledLink {
  label: string
  value: Text
  href?: string
}

export interface ResumeProject {
  name: string
  period: Text
  status: string
  summary: string
  tech: string[]
  points: Text[]
  links: { label: string; href: string }[]
  /** 내용을 다시 확인해야 하는 항목이면 true. 제목 옆에 표시가 붙는다. */
  needsReview?: boolean
}

export interface DatedItem {
  title: Text
  period: Text
  note?: Text
}

export interface Resume {
  name: string
  nameKo: Text
  headline: string
  intro: string
  /** public 폴더 기준 경로(예: '/resume/photo.jpg'). 없으면 사진 자리만 표시한다. */
  photo: string | null
  contacts: LabeledLink[]
  skills: { group: string; items: string[] }[]
  /** link가 있으면 줄 끝에 글 링크를 붙인다(예: 엔지니어링 글). */
  strengths: { text: string; link?: { label: string; href: string } }[]
  projects: ResumeProject[]
  portfolio: LabeledLink[]
  awards: DatedItem[]
  activities: DatedItem[]
  values: { title: string; text: string }[]
  tools: { name: string; note: string }[]
  education: DatedItem[]
  certificates: DatedItem[]
  military: DatedItem
  etc: Text[]
}

export const RESUME: Resume = {
  name: 'KIM CHANSOO',
  nameKo: "김찬수",
  headline: '프론트엔드 개발자 · 프로덕트 엔지니어',
  intro: '문제를 정의하고, 끝까지 해결합니다. 프론트엔드를 중심으로 백엔드와 배포, 출시 후 운영까지 책임집니다. 반복 작업은 AI와 자동화에 맡기고 무엇을 만들지 판단하는 데 시간을 씁니다.',
  photo: '/resume/20261215_111110_2.jpg',
  contacts: [
    { label: 'Email', value: 'chansoo1280@gmail.com', href: 'mailto:chansoo1280@gmail.com' },
    // 전화번호는 공개 사이트에 올리지 않는다. 내 PC의 .env.local에 RESUME_PHONE=010-... 을 적어 두면
    // 로컬에서 띄운 이력서(그리고 거기서 저장한 PDF)에만 나온다. GitHub Pages 빌드에는 값이 없어 줄이 빠진다.
    ...(process.env.RESUME_PHONE ? [{ label: 'Phone', value: process.env.RESUME_PHONE }] : []),
    { label: 'GitHub', value: 'github.com/chansoo1280', href: 'https://github.com/chansoo1280' },
    {
      label: 'Portfolio',
      value: 'chansoo1280.github.io/Portfolio',
      href: 'https://chansoo1280.github.io/Portfolio/',
    },
  ],
  skills: [
    { group: '프론트엔드', items: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'Zustand'] },
    { group: '앱·백엔드', items: ['Capacitor', 'PostgreSQL'] },
    { group: '테스트·배포', items: ['Vitest', 'Playwright', 'GitHub Actions'] },
  ],
  strengths: [
    {
      text: '기획부터 화면, 서버·DB, 배포까지 혼자 맡아 웹앱 세 개를 만들었고, 그중 두 개는 Android 앱으로 Google Play 출시 단계입니다.',
    },
    {
      text: '구현은 AI에게 맡기고 무엇을 왜 만들지 결정하는 데 집중하며, 결과물은 테스트와 CI로 검증해 책임집니다.',
      link: { label: '관련 글', href: 'https://chansoo1280.github.io/Portfolio/engineering/trusting-ai-output/' },
    },
    {
      text: '실무에서 YouTube API 활용, 데이터 시각화, A4 인쇄 페이지 같은 업무 화면을 직접 만들어본 경험이 있습니다.',
    },
  ],
  projects: [
    {
      name: 'KIYO — 비밀번호 관리자',
      period: '2026.07 - 진행 중',
      status: '개인 · 비공개 테스트 중',
      summary: '비밀번호와 로그인 계정을 기기 안에만 암호화해 저장하는 Android 앱. 네트워크 권한과 클라우드 동기화가 없습니다.',
      tech: ['React', 'TypeScript', 'Capacitor', 'Vitest', 'Playwright'],
      points: [
        'Web Crypto API로 데이터를 기기 안에서 암호화하고, PIN으로 만든 키는 메모리에만 보관',
        '웹앱에서 Android 로그인 폼 자동완성, 생체인증 잠금 해제 같은 네이티브 기능 구현',
        'SAF(Storage Access Framework)로 사용자가 고른 폴더에 자동 백업 지원',
        'GitHub Actions에서 Android 에뮬레이터로 자동완성·생체인증·백업 등 주요 네이티브 기능 E2E 테스트를 자동화하고, 릴리스 PR마다 난독화 빌드로 검증',
        '2021년에 만든 첫 버전(2021.10 - 2021.12)을 2026년에 React·TypeScript·Capacitor로 새로 만듦',
      ],
      links: [{ label: 'GitHub', href: 'https://github.com/chansoo1280/KIYO' }],
    },
    {
      name: '알고싶은 서울물가',
      period: '2026.12 - 진행 중',
      status: '개인 · Google Play',
      summary: '서울시 생필품 가격을 서울 전체와 25개 자치구별로 비교하는 웹 앱이자 Android 앱. 최근 4주 평균을 직전 4주와 비교합니다.',
      tech: ['Next.js', 'TypeScript', 'Capacitor', 'PostgreSQL', 'Drizzle ORM', 'GitHub Actions'],
      points: [
        'pnpm 모노레포로 웹 앱, Android 앱, 데이터 수집 작업, DB 스키마를 한 저장소에서 관리',
        'GitHub Actions가 매주 서울 열린데이터광장 API에서 가격을 수집·집계하고 웹 페이지 재검증까지 호출',
        'Neon PostgreSQL과 Drizzle ORM으로 스키마와 마이그레이션 관리',
        '버튼을 눌렀을 때만 위치 권한을 요청하는 등 회원 가입 없이 바로 쓰는 흐름으로 설계',
        '2021년에 만든 첫 버전(2021.12)을 2026년에 모노레포와 자동 수집 구조로 새로 만듦',
      ],
      links: [
        {
          label: 'Google Play',
          href: 'https://play.google.com/store/apps/details?id=io.github.chansoo1280.priceview',
        },
      ],
    },
    {
      name: 'CaseLogic — 법무사 2차 논술 학습',
      period: '2026.12 - 진행 중',
      status: '개인 · 개발 중',
      summary:
        '법무사 2차 논술을 판례로 공부하는 웹 서비스. 판례·개념 학습부터 답안 작성과 AI 채점까지 한 흐름으로 연습합니다.',
      tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Drizzle ORM', 'NextAuth', 'OpenRouter', 'Vitest', 'Playwright'],
      points: [
        '판례 학습, 개념 학습, 쟁점 추출, 답안 작성, 기출문제 응시 화면 구현',
        'OpenRouter로 답안을 AI 채점: 채점 작업 생성·조회·이의 제기 API와 폴링 워커, 답안 화면의 결과 패널까지 구현',
        '모델 연결부를 분리하고 가짜 모델 어댑터를 두어 실제 AI 호출 없이도 채점 흐름을 테스트',
        '국가법령정보 API로 판례 원문을 받아 학습 콘텐츠로 만들고, 게시 회차별로 DB에 저장해 학습·채점에 연결',
        'GitHub 로그인 관리자 화면에서 판례 추출·검수와 채점 기준 관리',
        '진행 중: 사례형 답안 작성, 관리자 화면의 판례 추출 스트리밍',
      ],
      links: [],
    },
  ],
  // 포트폴리오 주소는 연락처에 있으므로 따로 섹션을 두지 않는다. 항목을 넣으면 섹션이 다시 나온다.
  portfolio: [],
  values: [
    { title: '사용자 중심', text: '사용자가 실제로 겪는 불편을 기준으로 기능을 만들고 개선합니다.' },
    { title: '자동화', text: '반복 작업은 AI와 도구에 맡기고, 무엇을 만들지 판단하는 데 집중합니다.' },
    { title: '지속 가능성', text: '기능을 늘리기 전에 프로젝트의 완성도를 먼저 높입니다.' },
    { title: '오너십', text: 'AI가 만든 코드를 포함해 결과물에 책임을 집니다.' },
  ],
  tools: [],
  education: [{ title: '서울문화고등학교 · 문화콘텐츠디자인과', period: '2017.03 - 2020.02' }],
  certificates: [],
  military: { title: '육군 병장 만기전역', period: '2022.06 - 2023.12' },
  etc: [],
  awards: [],
  activities: [{ title: '법무사 시험 준비', period: '2024 - 2025' }],
}
