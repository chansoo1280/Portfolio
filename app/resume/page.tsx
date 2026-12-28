import type { Metadata } from 'next'
import Link from 'next/link'
import { EXPERIENCE, RESUME, isTodo } from '../../content/resume'
import type { DatedItem, ResumeProject, Text } from '../../content/resume'
import { ArrowIcon } from '../_components/icon'
import PrintButton from './print-button'

export const metadata: Metadata = {
  title: '이력서 — KIM CHANSOO',
  description: '프론트엔드 개발자 KIM CHANSOO의 이력서입니다.',
  robots: { index: false },
}

/** 글자 또는 '작성 필요' 점선 상자. */
function Value({ value }: { value: Text }) {
  if (isTodo(value)) return <span className="resume-todo">{value.todo}</span>
  return <>{value}</>
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="resume-section">
      <h2 className="resume-section-title">{title}</h2>
      {children}
    </section>
  )
}

function DatedList({ items }: { items: DatedItem[] }) {
  return (
    <ul className="resume-dated">
      {items.map((item, i) => (
        <li key={i}>
          <span className="resume-dated-title">
            <Value value={item.title} />
          </span>
          <span className="resume-period">
            <Value value={item.period} />
          </span>
          {item.note && (
            <span className="resume-dated-note">
              <Value value={item.note} />
            </span>
          )}
        </li>
      ))}
    </ul>
  )
}

/** 프로젝트 한 건. */
function ProjectEntry({ p }: { p: ResumeProject }) {
  return (
    <div className="resume-entry">
      <div className="resume-entry-head">
        <h3 className="resume-entry-title">
          {p.name}
          {p.needsReview && <span className="resume-todo resume-review">내용 확인 필요</span>}
        </h3>
        <span className="resume-period">
          <Value value={p.period} />
        </span>
      </div>
      <p className="resume-meta">{p.status}</p>
      <p className="resume-text">{p.summary}</p>
      <ul className="resume-bullets">
        {p.points.map((point, i) => (
          <li key={i}>
            <Value value={point} />
          </li>
        ))}
      </ul>
      <p className="resume-stack">
        {p.tech.join(', ')}
        {p.links.map((l) => (
          <a key={l.href} href={l.href}>
            {l.label}
          </a>
        ))}
      </p>
    </div>
  )
}

/**
 * 첫 쪽 오른쪽 단에 들어가는 프로젝트 수. 나머지 프로젝트와 그 아래 섹션은
 * 인쇄할 때 2단이 끝난 뒤 전체 폭으로 이어진다(화면에서는 오른쪽 단 그대로).
 */
const FIRST_PAGE_PROJECTS = 2

export default function ResumePage() {
  const r = RESUME

  return (
    <main id="home" tabIndex={-1} className="resume-screen">
      <div className="resume-toolbar">
        <Link href="/" className="resume-back text-sm text-text-secondary transition-colors hover:text-accent">
          <ArrowIcon direction="left" /> 포트폴리오로
        </Link>
        <PrintButton />
      </div>

      <article className="resume-sheet" aria-label="이력서">
        <header className="resume-header">
          <div className="resume-photo">
            {r.photo ? (
              // 정적 내보내기라 이미지 최적화를 쓰지 않으므로 img 태그를 그대로 쓴다.
              <img src={`/Portfolio${r.photo}`} alt={`${r.name} 증명사진`} />
            ) : (
              <span className="resume-todo">사진</span>
            )}
          </div>
          <div className="resume-identity">
            <h1 className="resume-name">
              <Value value={r.nameKo} />
              <span className="resume-name-en">{r.name}</span>
            </h1>
            <p className="resume-headline">{r.headline}</p>
          </div>
          <p className="resume-intro">{r.intro}</p>
        </header>

        <div className="resume-columns">
          <div className="resume-main">
            <Section title="핵심 역량">
              <ul className="resume-bullets">
                {r.strengths.map((s) => (
                  <li key={s.text}>
                    {s.text}
                    {s.link && (
                      <>
                        {' '}
                        <a href={s.link.href} className="resume-inline-link">
                          {s.link.label}
                        </a>
                      </>
                    )}
                  </li>
                ))}
              </ul>
            </Section>

            <Section title="프로젝트">
              {r.projects.slice(0, FIRST_PAGE_PROJECTS).map((p) => (
                <ProjectEntry key={p.name} p={p} />
              ))}
            </Section>
          </div>

          <div className="resume-rest">
            {r.projects.length > FIRST_PAGE_PROJECTS && (
              <section className="resume-section" aria-label="프로젝트 (계속)">
                {r.projects.slice(FIRST_PAGE_PROJECTS).map((p) => (
                  <ProjectEntry key={p.name} p={p} />
                ))}
              </section>
            )}

            {/* 활동과 병역은 내용이 짧아 한 줄에 나란히 둔다(좁은 화면에서는 위아래). */}
            <div className="resume-pair">
              {r.activities.length > 0 && (
                <Section title="활동">
                  <DatedList items={r.activities} />
                </Section>
              )}
              <Section title="병역">
                <DatedList items={[r.military]} />
              </Section>
            </div>

            <Section title="경력">
              {EXPERIENCE.map((job) => (
                <div key={job.company} className="resume-entry">
                  <div className="resume-entry-head">
                    <h3 className="resume-entry-title">{job.company}</h3>
                    <span className="resume-period">{job.period}</span>
                  </div>
                  <p className="resume-meta">{job.role}</p>
                  {job.projects.map((p) => (
                    <div key={p.name} className="resume-subentry">
                      <div className="resume-entry-head">
                        <h4 className="resume-subentry-title">{p.name}</h4>
                        <span className="resume-period">{p.period}</span>
                      </div>
                      {p.tech && <p className="resume-meta">{p.tech}</p>}
                      <ul className="resume-bullets">
                        {p.details.map((d) => (
                          <li key={d}>{d}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ))}
            </Section>

            {r.portfolio.length > 0 && (
              <Section title="포트폴리오">
                <dl className="resume-contacts">
                  {r.portfolio.map((l) => (
                    <div key={l.label}>
                      <dt>{l.label}</dt>
                      <dd>
                        {l.href && !isTodo(l.value) ? <a href={l.href}>{l.value}</a> : <Value value={l.value} />}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Section>
            )}

            {r.awards.length > 0 && (
              <Section title="수상">
                <DatedList items={r.awards} />
              </Section>
            )}

            {r.etc.length > 0 && (
              <Section title="기타">
                <ul className="resume-bullets">
                  {r.etc.map((e, i) => (
                    <li key={i}>
                      <Value value={e} />
                    </li>
                  ))}
                </ul>
              </Section>
            )}
          </div>
          <aside className="resume-side">
            <Section title="연락처">
              <dl className="resume-contacts">
                {r.contacts.map((c) => (
                  <div key={c.label}>
                    <dt>{c.label}</dt>
                    <dd>
                      {c.href && !isTodo(c.value) ? <a href={c.href}>{c.value}</a> : <Value value={c.value} />}
                    </dd>
                  </div>
                ))}
              </dl>
            </Section>

            <Section title="기술 스택">
              {/* 짧은 묶음(앱, CI/CD 등)은 한 줄에 나란히 놓인다. */}
              <div className="resume-skills">
                {r.skills.map((s) => (
                  <div key={s.group} className="resume-skill-group">
                    <p className="resume-label">{s.group}</p>
                    <ul className="resume-chips">
                      {s.items.map((item) => (
                        <li key={item} className="tech-chip">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Section>

            {r.tools.length > 0 && (
              <Section title="개발 외 툴">
                <ul className="resume-tools">
                  {r.tools.map((t) => (
                    <li key={t.name}>
                      <strong>{t.name}</strong>
                      <span>{t.note}</span>
                    </li>
                  ))}
                </ul>
              </Section>
            )}

            <Section title="가치관">
              <ul className="resume-tools">
                {r.values.map((v) => (
                  <li key={v.title}>
                    <strong>{v.title}</strong>
                    <span>{v.text}</span>
                  </li>
                ))}
              </ul>
            </Section>

            <Section title="학력">
              <DatedList items={r.education} />
            </Section>

            {r.certificates.length > 0 && (
              <Section title="자격증 및 어학">
                <DatedList items={r.certificates} />
              </Section>
            )}
          </aside>
        </div>
      </article>
    </main>
  )
}
