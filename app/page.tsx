import { loadContent } from '../content/data-loader'
import type { ContentData } from '../content/data-loader'
import HomeClient from './_home-client'

interface ProjectDetail {
  name: string
  period: string
  details: string[]
}

interface ExperienceEntry {
  company: string
  period: string
  role: string
  projects: ProjectDetail[]
}

const EXPERIENCE: ExperienceEntry[] = [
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

export default async function Home() {
  const { projects, engineering }: ContentData = await loadContent()

  return (
    <HomeClient
      projects={projects}
      engineeringArticles={engineering}
      experience={EXPERIENCE}
    />
  )
}
