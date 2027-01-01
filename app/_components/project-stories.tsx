import type { ProjectDetail, ProjectDetailStory, ProjectStoryVisual } from '../../content/data-loader'
import { ArrowIcon } from './icon'
import { ProjectScreenshot } from './project-screenshot'

function StoryVisual({ visual }: { visual: ProjectStoryVisual }) {
  return (
    <figure className={`project-story-visual project-story-visual-${visual.kind}`}>
      <figcaption>{visual.caption}</figcaption>
      {visual.kind === 'flow' ? (
        <ol className="project-story-flow">
          {visual.items.map((item, index) => (
            <li key={item.label}>
              {index > 0 && <span className="project-story-flow-arrow" aria-hidden="true"><ArrowIcon /></span>}
              <span className="project-story-flow-node"><strong>{item.label}</strong><span>{item.detail}</span></span>
            </li>
          ))}
        </ol>
      ) : (
        <dl className="project-story-options">
          {visual.items.map(item => (
            <div key={item.label} className={item.chosen ? 'project-story-chosen' : undefined}>
              <dt>{item.label}{item.chosen && <span className="project-story-choice-label">선택</span>}</dt>
              <dd>{item.detail}</dd>
            </div>
          ))}
        </dl>
      )}
    </figure>
  )
}

function Story({ story, index, detail }: { story: ProjectDetailStory; index: number; detail: ProjectDetail }) {
  const screenshot = story.screenshot === undefined ? undefined : detail.screenshots[story.screenshot]
  return (
    <section className="project-story" aria-labelledby={`project-story-${index + 1}`}>
      <div className="project-story-heading">
        <span className="project-story-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
        <h3 id={`project-story-${index + 1}`}>{story.question}</h3>
      </div>
      <div className="project-story-layout">
        <div className="project-story-copy">
          <p className="project-story-answer">{story.answer}</p>
          <p className="project-story-text">{story.text}</p>
          {story.metrics && (
            <dl className="project-story-metrics">
              {story.metrics.map(metric => <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}</dd></div>)}
            </dl>
          )}
          {story.visual && <StoryVisual visual={story.visual} />}
          {story.note && <p className="project-story-note">{story.note}</p>}
        </div>
        {screenshot && <aside className="project-story-media" aria-label="관련 제품 화면"><ProjectScreenshot screen={screenshot} /></aside>}
      </div>
    </section>
  )
}

export function ProjectStories({ detail }: { detail: ProjectDetail }) {
  if (!detail.stories?.length) return null
  return (
    <section className="project-case-stories" aria-labelledby="project-stories">
      <h2 id="project-stories">핵심 설계 결정</h2>
      {detail.stories.map((story, index) => <Story key={story.question} story={story} index={index} detail={detail} />)}
    </section>
  )
}
