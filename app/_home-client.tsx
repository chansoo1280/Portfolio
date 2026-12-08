"use client"

import { useState, useEffect } from 'react'
import Link from 'next/link'
import type { Project, EngineeringArticle } from '../content/data-loader'
import { ProjectLinks } from './_components/project-links'
import { ArrowIcon } from './_components/icon'

interface NavItem {
  href: string
  label: string
}

interface NavBarProps {
  activeSection: string
  onNavClick: (key: string) => void
}

interface ExternalLinkProps {
  children: React.ReactNode
  href: string
}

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

interface HomeClientProps {
  projects: Project[]
  engineeringArticles: EngineeringArticle[]
  experience: ExperienceEntry[]
}

const NAV_ITEMS: NavItem[] = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#works', label: 'Works' },
  { href: '#engineering', label: 'Engineering' },
  { href: '#contact', label: 'Contact' },
]

// 홈 내 섹션으로 스크롤
const sectionIdMap: Record<string, string> = {
  about: 'about-home',
  experience: 'experience-home',
  works: 'works-home',
  engineering: 'engineering-preview',
  contact: 'contact-home',
}

// 모션 축소 설정이면 부드러운 스크롤 대신 즉시 이동
const scrollBehavior = (): ScrollBehavior =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'

const scrollToKey = (key: string, behavior: ScrollBehavior) => {
  const targetId = sectionIdMap[key]
  const el = targetId ? document.getElementById(targetId) : null
  if (el) {
    el.scrollIntoView({ behavior })
  } else {
    window.scrollTo({ top: 0, behavior })
  }
}

function NavBar({ activeSection, onNavClick }: NavBarProps) {
  return (
    <nav className="bg-bg border-b border-border">
      <div className="mx-auto flex max-w-[64rem] flex-col gap-3 py-4 md:flex-row md:items-center md:justify-between md:gap-0 md:py-0 md:h-[4.5rem] px-6">
      <div className="text-lg font-semibold tracking-tight text-text">포트폴리오</div>
      <ul className="flex flex-wrap gap-x-4 gap-y-2 md:gap-6">
        {NAV_ITEMS.map((item) => {
          const key = item.href.replace('#', '')
          return (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={(e) => {
                  e.preventDefault()
                  onNavClick(key)
                }}
                className={
                  activeSection === key
                    ? 'text-text border-b-2 border-accent pb-1'
                    : 'text-text-secondary border-b-2 border-transparent pb-1 transition-colors duration-200 hover:text-text hover:border-accent'
                }
              >
                {item.label}
              </a>
            </li>
          )
        })}
      </ul>
      </div>
    </nav>
  )
}

function Divider() {
  return <hr className="divider" />
}

function ExternalLink({ children, href }: ExternalLinkProps) {
  return (
    <a href={href} className="btn" target="_blank" rel="noopener noreferrer">
      {children}
      <ArrowIcon direction="up-right" />
    </a>
  )
}

export default function HomeClient({ projects, engineeringArticles, experience }: HomeClientProps) {
  const [activeSection, setActiveSection] = useState('home')

  const handleNavClick = (key: string) => {
    // 주소창 해시를 갱신해 링크 공유·새로고침 시 같은 섹션으로 돌아오게 함
    window.history.replaceState(null, '', `#${key}`)
    scrollToKey(key, scrollBehavior())
  }

  // #works 같은 메뉴 해시로 직접 들어오거나 해시가 바뀌면 해당 섹션으로 이동
  useEffect(() => {
    const handleHash = () => {
      const key = window.location.hash.replace('#', '')
      if (key && Object.hasOwn(sectionIdMap, key)) scrollToKey(key, 'auto')
    }
    handleHash()
    window.addEventListener('hashchange', handleHash)
    return () => window.removeEventListener('hashchange', handleHash)
  }, [])

  // Sequential word animations on scroll into view
  useEffect(() => {
    const animatedElements = Array.from(document.querySelectorAll('.highlight-word, .underline-word'))
    if (animatedElements.length === 0) return

    let animationTimeouts: ReturnType<typeof setTimeout>[] = []
    let triggered = false

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !triggered) {
            triggered = true
            observer.disconnect()

            if (prefersReducedMotion) {
              // 축약 모드: 즉시 표시 (애니메이션 없음)
              animatedElements.forEach((el) => {
                el.classList.add('visible')
              })
            } else {
              // Trigger animations sequentially
              animatedElements.forEach((el, index) => {
                const delay = index * 800 // 800ms per animation
                const timeout = setTimeout(() => {
                  el.classList.add('visible')
                }, delay)
                animationTimeouts.push(timeout)
              })
            }
          }
        })
      },
      { threshold: 0.5, rootMargin: '0px 0px -10% 0px' }
    )

    // Observe only the first element to trigger the sequence
    observer.observe(animatedElements[0])

    return () => {
      observer.disconnect()
      animationTimeouts.forEach((t) => clearTimeout(t))
    }
  }, [])

  // 홈 내 스크롤 위치에 따라 active 섹션 업데이트
  useEffect(() => {
    const sectionIds = ['about-home', 'works-home', 'engineering-preview', 'contact-home']

    const handleScroll = () => {
      // 폰트 로딩·리사이즈로 레이아웃이 바뀌므로 위치를 매번 다시 계산
      const sections = sectionIds.flatMap((id) => {
        const el = document.getElementById(id)
        return el ? [{ id, top: el.getBoundingClientRect().top + window.scrollY }] : []
      })

      const scrollY = window.scrollY + window.innerHeight * 0.2

      // 페이지 맨 아래 도달 시 마지막 섹션 강제 활성화
      const scrollHeight = Math.max(
        document.documentElement.scrollHeight,
        document.body.scrollHeight
      )
      const isAtBottom = window.scrollY + window.innerHeight >= scrollHeight - 10

      let active = 'home'
      sections.forEach((s) => {
        if (scrollY >= s.top) {
          active = s.id.replace('-home', '').replace('-preview', '')
        }
      })

      if (isAtBottom) {
        active = 'contact'
      }

      setActiveSection(active)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)
    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  return (
    <>
      <header className="sticky top-0 z-50">
        <NavBar activeSection={activeSection} onNavClick={handleNavClick} />
      </header>

      {/* 넓은 화면에서 줄이 너무 길어지지 않도록 본문 폭을 제한 */}
      <main className="mx-auto max-w-[64rem]">
      {/* Hero 섹션 */}
      <section id="home" className="min-h-screen min-h-dvh flex items-center px-6 py-32 pb-40">
        <div>
          <div className="grid grid-cols-1 gap-16 items-start py-8">
            <div>
              <h1 className="hero-name">KIM CHANSOO</h1>
              <div className="hero-role">
                프론트엔드 개발자 · 프로덕트 엔지니어
              </div>
              <p className="hero-tagline">
                <span className="highlight-word" data-text="문제">문제</span>를 <span className="underline-word">이해</span>하고, <span className="highlight-word" data-text="끝">끝</span>까지 <span className="underline-word">해결</span>합니다.
              </p>
              <p className="hero-desc">
                무엇을 만들어야 하는지 고민하고, 실제 사용 가능한 결과물로 완성하는 개발자입니다.
              </p>
              <div className="hero-cta">
                <a href="#works-home" className="btn" onClick={(e) => { e.preventDefault(); handleNavClick('works') }}>
                  프로젝트 보기
                  <ArrowIcon />
                </a>
                <a href="#experience-home" className="btn" onClick={(e) => { e.preventDefault(); handleNavClick('experience') }}>
                  경력 보기
                  <ArrowIcon direction="down" />
                </a>
              </div>
              <div className="hero-meta">
                <span>대한민국, 서울</span>
                <span>협업 및 채용 제안 환영</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Divider />

      {/* About */}
      <section id="about-home" className="px-6 py-24">
        <div className="mb-16 text-left">
          <span className="inline-block text-sm font-medium uppercase tracking-wider text-text-secondary mb-3">About</span>
          <h2 className="section-title">소개</h2>
          <p className="section-desc">
            사용자가 실제로 쓰는 기능을 만들고, 반복 작업은 AI와 자동화에 맡겨 더 중요한 결정에 시간을 씁니다.
          </p>
        </div>

        <div className="flex flex-col gap-16">
          <div>
            <h3 className="text-xl font-semibold text-text mb-4">
              개발 철학
            </h3>
            <div className="flex flex-col gap-3">
              <div className="philosophy-item"><strong className="philosophy-title">사용자 중심</strong> — 사용자가 실제로 겪는 불편을 기준으로 기능을 만들고 개선합니다.</div>
              <div className="philosophy-item"><strong className="philosophy-title">자동화</strong> — 반복 작업은 최대한 AI와 도구에 맡기고, 개발자는 무엇을 만들지 판단하고 결정하는 데 집중합니다.</div>
              <div className="philosophy-item"><strong className="philosophy-title">지속 가능성</strong> — 양보다 꾸준한 개선을 목표로, 기능을 늘리기 전에 테스트와 코드 품질을 먼저 개선합니다.</div>
              <div className="philosophy-item"><strong className="philosophy-title">성장 마인드셋</strong> — 한계를 정하지 않고 계속 배우며 영역을 넓혀 갑니다.</div>
              <div className="philosophy-item"><strong className="philosophy-title">오너십</strong> — AI 생성 코드를 포함해 결과물에 책임을 집니다.</div>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <h3 className="text-xl font-semibold text-text mb-4">
              기술 스택
            </h3>
            <div className="stack-list">
              <div className="stack-item">
                <strong className="text-sm font-medium uppercase tracking-wider text-text-secondary block mb-3">프론트엔드</strong>
                <div className="flex flex-wrap gap-3 mb-8">
                  <span className="stack-tag">React</span>
                  <span className="stack-tag">Next.js</span>
                  <span className="stack-tag">TypeScript</span>
                  <span className="stack-tag">Tailwind</span>
                </div>
              </div>
              <div className="stack-item">
                <strong className="text-sm font-medium uppercase tracking-wider text-text-secondary block mb-3">백엔드 & 인프라</strong>
                <div className="flex flex-wrap gap-3 mb-8">
                  <span className="stack-tag">Node.js</span>
                  <span className="stack-tag">Database</span>
                  <span className="stack-tag">Docker</span>
                  <span className="stack-tag">AWS</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Divider />

      <section id="works-home" className="px-6 py-24">
        <div className="flex justify-between items-baseline mb-20">
          <div>
            <span className="inline-block text-sm font-medium uppercase tracking-wider text-text-secondary mb-3">Works</span>
            <h2 className="section-title mb-0">
              프로젝트 &amp; 경력
            </h2>
          </div>
          <span className="text-sm font-medium text-text-secondary">{projects.length} projects</span>
        </div>

        <Divider />

        {projects.map((project) => (
          <div key={project.number} className="grid grid-cols-1 gap-8 py-16 border-b border-border last:border-0 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] md:gap-12">
            <div className="flex flex-col gap-2">
              <span className="text-sm font-medium text-text-muted">{project.number}</span>
              <span className="text-xs font-medium text-accent uppercase tracking-wider">{project.status}</span>
              <span className="badge self-start">{project.year}</span>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc whitespace-pre-line">{project.desc}</p>
              <div className="project-tech">
                {project.tech.map((t) => (
                  <span key={t} className="tech-chip">{t}</span>
                ))}
              </div>
              <div className="project-actions">
                <Link href={`/works/${project.slug}`} className="btn">
                  프로젝트 상세 보기
                  <ArrowIcon />
                </Link>
                <ProjectLinks project={project} />
              </div>
            </div>
            <div className="project-preview project-preview--fill">
              <div className="project-preview-placeholder">{project.preview}</div>
            </div>
          </div>
        ))}
        {/* Experience (Works 안의 하위 섹션) */}
        <div id="experience-home" className="pt-24">
          <div className="mb-16 text-left">
            <span className="inline-block text-sm font-medium uppercase tracking-wider text-text-secondary mb-3">Experience</span>
            <h3 className="text-2xl font-semibold text-text mb-4">경력</h3>
            <p className="section-desc">
              프론트엔드 개발자로 근무하며, 실제 사용자가 쓰는 서비스를 개발했습니다.
            </p>
          </div>

          {experience.map((exp) => (
            <div key={exp.company} className="mb-16">
              <div className="mb-4">
                <span className="badge text-xs mb-2">{exp.period}</span>
                <div className="flex items-baseline gap-4 flex-wrap">
                  <h4 className="text-lg font-semibold text-text">{exp.company}</h4>
                  <span className="text-sm text-text-secondary">{exp.role}</span>
                </div>
              </div>
              <ul className="flex flex-col gap-2">
                {exp.projects.map((proj, idx) => (
                  <li key={idx} className="text-sm text-text-secondary flex items-baseline gap-3">
                    <span className="text-xs font-medium text-text-muted whitespace-nowrap">{proj.period}</span>
                    <span className="text-text">{proj.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>
      </section>

      <Divider />

      {/* Engineering preview (3 items only) */}
      <section id="engineering-preview" className="px-6 py-24">
        <div className="flex justify-between items-end gap-4 mb-12">
          <div>
            <span className="inline-block text-sm font-medium uppercase tracking-wider text-text-secondary mb-3">Engineering</span>
            <h2 className="section-title mb-0">엔지니어링 글</h2>
          </div>
          <Link href="/engineering" className="inline-flex items-center gap-1 text-sm font-medium text-accent whitespace-nowrap transition-colors hover:text-accent-hover">
            전체 보기
            <ArrowIcon />
          </Link>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {engineeringArticles.slice(0, 3).map((article) => (
            <div key={article.number} className="eng-card">
              <span className="eng-category">{article.category}</span>
              <h3>{article.title}</h3>
              <p>{article.desc}</p>
              <span className="read-time">{article.readTime}</span>
              <Link href={`/engineering/${article.slug}`} className="read-link">
                글 읽기
                <ArrowIcon />
              </Link>
            </div>
          ))}
        </div>
      </section>

      <Divider />

      {/* Contact */}
      <section id="contact-home" className="px-6 py-24">
        <div className="text-center max-w-[40rem] mx-auto">
          <span className="inline-block text-sm font-medium uppercase tracking-wider text-text-secondary mb-3">Contact</span>
          <h2 className="section-title">연락하기</h2>
          <p className="contact-intro">
            함께 성장할 팀을 찾고 있습니다. 아래 채널로 연락 주세요.
          </p>
          <ul className="contact-list flex flex-col items-center gap-5 mt-10">
            <li className="contact-item flex items-center justify-center gap-4 whitespace-nowrap">
              <strong className="font-semibold text-text-secondary">Email:</strong>
              <a href="mailto:chansoo1280@naver.com">chansoo1280@naver.com</a>
            </li>
            <li className="contact-item flex items-center justify-center gap-4 whitespace-nowrap">
              <strong className="font-semibold text-text-secondary">GitHub:</strong>
              <ExternalLink href="https://github.com/chansoo1280">github.com/chansoo1280</ExternalLink>
            </li>
          </ul>
        </div>
      </section>

      </main>

      <footer className="border-t border-border px-6 py-16 text-center text-sm text-text-muted">
        <div className="max-w-[64rem] mx-auto px-6">
          © 2026 KIM CHANSOO. All rights reserved.
        </div>
      </footer>
    </>
  )
}
