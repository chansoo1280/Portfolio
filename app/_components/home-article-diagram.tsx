import { ARTICLE_DIAGRAMS, BRANCH_ICONS } from '../../content/article-diagrams'
import { ArrowIcon } from './icon'

/** A small figure for the portfolio's home cards, not the article's full diagram. */
export default function HomeArticleDiagram({ slug }: { slug: string }) {
  const diagram = ARTICLE_DIAGRAMS[slug]
  if (!diagram) return null

  if (diagram.kind === 'timeline') return (
    <div className="home-diagram home-mini-timeline" role="group" aria-label={diagram.title}>
      <ol className="home-mini-timeline-track">
        <li><small>2021</small><span className="home-mini-point" aria-hidden="true" /><strong>직접 구현</strong><span>실무 개발</span></li>
        <li><small>전환기</small><span className="home-mini-point" aria-hidden="true" /><strong>새로운 길</strong><span>법학 공부</span></li>
        <li><small>2025</small><span className="home-mini-point" aria-hidden="true" /><strong>AI 협업</strong><span>개발 복귀</span></li>
      </ol>
    </div>
  )

  if (diagram.kind === 'branches') return (
    <div className="home-diagram home-diagram-blue home-mini-branches" role="group" aria-label={diagram.title}>
      <strong className="home-mini-branch-root">AI 활용</strong>
      <div className="home-mini-branch-lines" aria-hidden="true" />
      <ul className="home-mini-branch-nodes">
        {['지식 획득', '작업 위임', '역량 확장'].map((label, index) => (
          <li key={label}>
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={BRANCH_ICONS[index]} /></svg>
            <strong>{label}</strong>
          </li>
        ))}
      </ul>
    </div>
  )

  if (diagram.kind === 'verification') return (
    <div className="home-diagram home-diagram-slate home-mini-verification" role="group" aria-label={diagram.title}>
      <ol className="home-mini-verification-track">
        <li><small>Specify</small><strong>명세</strong><ArrowIcon className="home-mini-forward" /></li>
        <li><small>Implement</small><strong>구현</strong><ArrowIcon className="home-mini-forward" /></li>
        <li><small>Verify</small><strong>검증</strong></li>
      </ol>
      <div className="home-mini-loop" aria-hidden="true"><svg width="100%" height="19" viewBox="0 0 250 19" fill="none" preserveAspectRatio="none"><path d="M247 1v5a10 10 0 0 1-10 10H3M8 11l-5 5 5 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" /></svg></div>
      <span className="home-mini-feedback">검증 결과를 명세에 반영</span>
    </div>
  )
  return null
}