/** Four deliberately different, content-based read-only illustrations. */
type DiagramKind = 'timeline' | 'branches' | 'verification' | 'roles'
export interface ArticleDiagram {
  title: string
  heading: string
  kind: DiagramKind
}

export const ARTICLE_DIAGRAMS: Record<string, ArticleDiagram> = {
  'why-i-started-developing-again': {
    title: '다시 개발을 시작한 과정',
    kind: 'timeline',
    heading: '다시 개발에 흥미를 느끼다',
  },
  'developing-with-ai': {
    title: 'AI를 활용하는 세 가지 방식',
    kind: 'branches',
    heading: 'AI를 활용하는 세 가지 방식',
  },
  'trusting-ai-output': {
    title: '검증 결과를 명세에 반영하는 작업 흐름',
    kind: 'verification',
    heading: '1. 문서로 AI에게 프로젝트의 의도와 방향을 전달합니다',
  },
  'changing-how-developers-work': {
    title: '개발자와 AI의 협업 흐름',
    kind: 'roles',
    heading: '1. 역할을 나누고 대화로 협업합니다',
  },
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]!))
}

const timeline = `
  <div class="diagram-figure-title">개발을 다시 시작하게 된 계기</div>
  <ol class="diagram-timeline">
    <li><span class="diagram-date">2021</span><span class="diagram-point" aria-hidden="true"></span><strong>실무 개발</strong><span>프론트 단독 담당<br/>생산성에 대한 고민</span></li>
    <li><span class="diagram-date">전환기</span><span class="diagram-point" aria-hidden="true"></span><strong>새로운 길</strong><span>군 복무<br/>법학·법무사 공부</span></li>
    <li><span class="diagram-date">2025</span><span class="diagram-point" aria-hidden="true"></span><strong>AI와 개발 복귀</strong><span>Copilot 경험<br/>더 넓은 역할의 가능성</span></li>
  </ol>
  <div class="diagram-caption">반복 작업의 한계를 고민하다가 AI와 협업할 가능성을 발견</div>
`

export const BRANCH_ICONS = [
  'M5 7c4-1 8 0 11 3 3-3 7-4 11-3v18c-4-1-8 0-11 3-3-3-7-4-11-3V7Zm11 3v18M9 12l4 1m-4 4 4 1m6-5 4-1m-4 6 4-1',
  'M4 16h9m-5-5 5 5-5 5m7-11h12v12H15V10Zm3 4h6m-6 4h4',
  'M5 26h22M7 22v-6h5v6m3 0V10h5v12m3 0V5h4v17M7 11l7-5 7 1 5-4',
] as const

const branches = `
  <div class="diagram-branch-root"><span>AI 활용</span></div>
  <div class="diagram-branch-line" aria-hidden="true"></div>
  <ul class="diagram-branches">
    <li><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="${BRANCH_ICONS[0]}" stroke-linecap="round" stroke-linejoin="round"/></svg><strong>지식 획득</strong><span>질문 · 설명 · 학습</span></li>
    <li><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="${BRANCH_ICONS[1]}" stroke-linecap="round" stroke-linejoin="round"/></svg><strong>작업 위임</strong><span>코드 · 테스트 · 문서</span></li>
    <li><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="${BRANCH_ICONS[2]}" stroke-linecap="round" stroke-linejoin="round"/></svg><strong>역량 확장</strong><span>낯선 기술 활용</span></li>
  </ul>
  <div class="diagram-caption">핵심 기술은 깊게, 필요한 다른 기술은 이해하고 활용</div>
`

const verification = `
  <div class="diagram-figure-title">명세부터 개선까지 이어지는 검증 흐름</div>
  <ol class="diagram-verification">
    <li class="verify-analyze"><span>Analyze</span><strong>문제 분석</strong></li>
    <li class="verify-specify"><span>Specify</span><strong>명세 작성</strong></li>
    <li class="verify-plan"><span>Plan</span><strong>작업 계획</strong></li>
    <li class="verify-implement"><span>Implement</span><strong>구현</strong></li>
    <li class="verify-verify"><span>Verify</span><strong>테스트·리뷰</strong></li>
    <li class="verify-iterate"><span>Iterate</span><strong>수정·개선</strong></li>
  </ol>
  <div class="diagram-feedback"><svg viewBox="0 0 32 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M28 4v6a8 8 0 0 1-8 8H4m6-6-6 6 6 6" stroke-linecap="round" stroke-linejoin="round"/></svg><span>검증에서 문제 발견 → 명세·계획을 갱신하고 필요한 단계로 복귀</span></div>
`

type RoleRow = [area: string, developer: string, ai: string]

const compactRoles: RoleRow[] = [
  ['방향·계획', '목표·범위 결정', '요구사항 정리·구현 계획'],
  ['구현', '방향 검토·결과 판단', '코드·수정·문서화'],
  ['검증·통합', '최종 판단·PR 검토·병합', '테스트·CI·PR 준비'],
]

const fullRoles: RoleRow[] = [
  ['문제·방향', '목표와 우선순위 결정', '요구사항 정리와 대안 조사'],
  ['계획', '작업 범위와 완료 조건 결정', '작업 분해와 구현 계획 작성'],
  ['구현', '방향 검토와 결과 판단', '코드 작성·수정·문서화'],
  ['검증', '기준 설정과 최종 판단', '테스트·린트 실행, 오류 분석'],
  ['반복 업무', 'PR 검토와 병합', '브랜치·커밋·PR 준비, CI 자동화'],
]

function rolesDiagram(rows: RoleRow[]) {
  return `
    <div class="diagram-figure-title">개발자와 AI가 나누어 맡는 일</div>
    <div class="diagram-role-matrix" role="table" aria-label="업무 영역별 개발자와 AI 역할">
      <div class="role-matrix-row role-matrix-header" role="row">
        <span role="columnheader">업무 영역</span><span class="role-person" role="columnheader">개발자</span><span class="role-ai" role="columnheader">AI·시스템</span>
      </div>
      ${rows.map(([area, developer, ai]) => `<div class="role-matrix-row" role="row"><strong role="rowheader">${escapeHtml(area)}</strong><div role="cell" class="role-person">${escapeHtml(developer)}</div><div role="cell" class="role-ai">${escapeHtml(ai)}</div></div>`).join('')}
    </div>
    <div class="diagram-caption">개발자는 방향과 판단, AI는 구현과 반복 업무를 중심으로 협업</div>
  `
}
const rolesCompact = rolesDiagram(compactRoles)
const roles = rolesDiagram(fullRoles)
const contents: Record<DiagramKind, string> = { timeline, branches, verification, roles }

/** Local curated HTML only; same renderer for list thumbnails and in-article figures. */
export function renderArticleDiagram(diagram: ArticleDiagram, compact = false) {
  return `<div class="docs-flow diagram-type-${diagram.kind}" role="group" aria-label="${escapeHtml(diagram.title)}">${diagram.kind === "roles" && compact ? rolesCompact : contents[diagram.kind]}</div>\n`
}