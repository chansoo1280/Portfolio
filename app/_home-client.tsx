"use client"

import { useState, useEffect } from 'react'
import Link from 'next/link'
import type { Project, EngineeringArticle } from '../content/data-loader'
import { ProjectLinks } from './_components/project-links'
import { ArrowIcon } from './_components/icon'
import { ProjectPreview } from './_components/project-preview'
import { HOME_RESTORE_KEY, HOME_SCROLL_KEY } from './_components/home-scroll'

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
  { href: '#about', label: 'About' },
  { href: '#works', label: 'Works' },
  { href: '#experience', label: 'Experience' },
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

// 뒤로/앞으로 가기로 홈에 돌아왔는지 기억해, 이전 스크롤 위치를 애니메이션 없이 복원
let cameBackViaHistory = false
if (typeof window !== 'undefined') {
  window.addEventListener('popstate', () => {
    cameBackViaHistory = true
  })
}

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
      <div className="mx-auto flex max-w-[64rem] flex-col gap-3 py-4 min-[480px]:flex-row min-[480px]:items-center min-[480px]:justify-between min-[480px]:gap-6 min-[480px]:py-0 min-[480px]:h-[4.5rem] px-6">
      <a
        href="#home"
        onClick={(e) => {
          e.preventDefault()
          onNavClick('home')
        }}
        className="text-lg font-semibold tracking-tight text-text"
      >
        포트폴리오
      </a>
      <ul className="nav-list flex justify-end whitespace-nowrap py-1 md:justify-start md:gap-6 md:py-0 md:text-base">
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

/** 스크롤을 어느 정도 내리면 오른쪽 아래에 나타나는 '맨 위로' 버튼 */
function ScrollTopButton({ onClick }: { onClick: () => void }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const update = () => setVisible(window.scrollY > window.innerHeight * 0.6)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <button
      type="button"
      className="scroll-top"
      data-hidden={!visible}
      aria-label="맨 위로"
      tabIndex={visible ? 0 : -1}
      onClick={onClick}
    >
      <ArrowIcon direction="up" />
    </button>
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
  // 상단 고정 메뉴 높이를 CSS 변수로 알려 섹션 이동 시 제목이 메뉴에 가리지 않게 함
  // (globals.css의 html { scroll-padding-top: var(--nav-height) })
  useEffect(() => {
    const header = document.querySelector('header')
    if (!header) return
    const update = () => document.documentElement.style.setProperty('--nav-height', `${header.offsetHeight}px`)
    update()
    const observer = new ResizeObserver(update)
    observer.observe(header)
    return () => {
      observer.disconnect()
      document.documentElement.style.removeProperty('--nav-height')
    }
  }, [])

  // html의 scroll-behavior: smooth를 무시하도록 'instant'로 이동
  useEffect(() => {
    const handleHash = () => {
      const key = window.location.hash.replace('#', '')
      if (key && Object.hasOwn(sectionIdMap, key)) scrollToKey(key, 'instant')
    }

    const savedY = sessionStorage.getItem(HOME_SCROLL_KEY)
    // 뒤로가기 또는 상세 페이지의 '포트폴리오로'로 돌아오면 이전 위치로
    const wantsRestore = cameBackViaHistory || sessionStorage.getItem(HOME_RESTORE_KEY) === '1'
    sessionStorage.removeItem(HOME_RESTORE_KEY)
    if (wantsRestore && savedY !== null) {
      window.scrollTo({ top: Number(savedY), behavior: 'instant' })
    } else {
      handleHash()
    }
    cameBackViaHistory = false

    // 링크를 누르는 순간의 위치를 저장 (페이지가 바뀌면 이미 맨 위로 이동해 있음)
    const saveScroll = () => sessionStorage.setItem(HOME_SCROLL_KEY, String(window.scrollY))

    window.addEventListener('hashchange', handleHash)
    document.addEventListener('click', saveScroll, true)
    return () => {
      window.removeEventListener('hashchange', handleHash)
      document.removeEventListener('click', saveScroll, true)
    }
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
    const sectionIds = ['about-home', 'works-home', 'experience-home', 'engineering-preview', 'contact-home']

    const handleScroll = () => {
      // 폰트 로딩·리사이즈로 레이아웃이 바뀌므로 위치를 매번 다시 계산
      const sections = sectionIds.flatMap((id) => {
        const el = document.getElementById(id)
        return el ? [{ id, top: el.getBoundingClientRect().top + window.scrollY }] : []
      })

      // 상단 고정 메뉴가 가리는 높이를 빼고, 보이는 영역의 위쪽 20% 지점을 기준으로 판단
      const navHeight = document.querySelector('header')?.offsetHeight ?? 0
      const scrollY = window.scrollY + navHeight + (window.innerHeight - navHeight) * 0.2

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
      <ScrollTopButton onClick={() => handleNavClick('home')} />
      <header className="sticky top-0 z-50">
        <NavBar activeSection={activeSection} onNavClick={handleNavClick} />
      </header>

      {/* 넓은 화면에서 줄이 너무 길어지지 않도록 본문 폭을 제한 */}
      <main className="mx-auto max-w-[64rem]">
      {/* Hero 섹션 */}
      <section id="home" className="flex items-center px-6 pt-14 pb-14 md:min-h-screen md:min-h-dvh md:py-32 md:pb-40">
        <div>
          <div className="grid grid-cols-1 gap-16 items-start py-8">
            <div>
              <h1 className="hero-name">KIM CHANSOO</h1>
              <div className="hero-role">
                프론트엔드 개발자 · 프로덕트 엔지니어
              </div>
              <p className="hero-tagline">
                {/* 좁은 화면에서는 '정의하고,' 뒤에서만 줄바꿈 */}
                <span className="inline-block whitespace-nowrap"><span className="highlight-word" data-text="문제">문제</span>를 <span className="underline-word">정의</span>하고,</span>{' '}
                <span className="inline-block whitespace-nowrap"><span className="highlight-word" data-text="끝">끝</span>까지 <span className="underline-word">해결</span>합니다.</span>
              </p>
              <p className="hero-desc">
                프론트엔드를 중심으로 백엔드와 배포, 출시 후 운영까지 책임집니다.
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
                <a href="#contact-home" className="inline-flex items-center gap-1 text-accent transition-colors hover:text-accent-hover" onClick={(e) => { e.preventDefault(); handleNavClick('contact') }}>
                  협업 및 채용 제안 환영
                  <ArrowIcon direction="down" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Divider />

      {/* About */}
      <section id="about-home" className="px-6 py-14 md:py-24">
        <div className="mb-10 text-left md:mb-16">
          <span className="inline-block text-sm font-medium uppercase tracking-wider text-text-secondary mb-3">About</span>
          <h2 className="section-title">소개</h2>
          <p className="section-desc">
            사용자가 실제로 쓰는 기능을 만들고, 반복 작업은 AI와 자동화에 맡겨 더 중요한 결정에 시간을 씁니다.
          </p>
        </div>

        <div className="flex flex-col gap-10 md:gap-16">
          <div>
            <h3 className="text-xl font-semibold text-text mb-4">
              개발 철학
            </h3>
            <div className="flex flex-col gap-3">
              <div className="philosophy-item"><strong className="philosophy-title">사용자 중심</strong> — <span className="key-phrase">사용자가 실제로 겪는 불편</span>을 기준으로 기능을 만들고 개선합니다.</div>
              <div className="philosophy-item"><strong className="philosophy-title">자동화</strong> — 반복 작업은 최대한 AI와 도구에 맡기고, 개발자는 <span className="key-phrase">무엇을 만들지 판단하고 결정</span>하는 데 집중합니다.</div>
              <div className="philosophy-item"><strong className="philosophy-title">지속 가능성</strong> — 양보다 꾸준한 개선을 목표로, 기능을 늘리기 전에 <span className="key-phrase">프로젝트의 완성도</span>를 먼저 높입니다.</div>
              <div className="philosophy-item"><strong className="philosophy-title">성장 마인드셋</strong> — 한계를 정하지 않고 <span className="key-phrase">계속 배우며</span> 영역을 넓혀 갑니다.</div>
              <div className="philosophy-item"><strong className="philosophy-title">오너십</strong> — AI 생성 코드를 포함해 <span className="key-phrase">결과물에 책임</span>을 집니다.</div>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <h3 className="text-xl font-semibold text-text mb-4">
              기술 스택
            </h3>
            <div className="flex flex-wrap gap-3">
              <span className="stack-tag">React</span>
              <span className="stack-tag">TypeScript</span>
              <span className="stack-tag">Capacitor</span>
              <span className="stack-tag">GitHub Actions</span>
            </div>
          </div>
        </div>
      </section>

      <Divider />

      <section id="works-home" className="px-6 py-14 md:py-24">
        <div className="flex justify-between items-baseline mb-10 md:mb-16">
          <div>
            <span className="inline-block text-sm font-medium uppercase tracking-wider text-text-secondary mb-3">Works</span>
            <h2 className="section-title mb-0">
              프로젝트
            </h2>
          </div>
          <span className="text-sm font-medium text-text-secondary">{projects.length} projects</span>
        </div>

        {projects.map((project, i) => (
          <div key={project.number} className={`grid grid-cols-1 gap-8 py-10 md:py-16 ${i === 0 ? 'pt-0 md:pt-0' : ''} border-b border-border last:border-0 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] md:gap-12`}>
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
            <ProjectPreview project={project} className="project-preview--fill" />
          </div>
        ))}
      </section>

      <Divider />

      {/* Experience */}
      <section id="experience-home" className="px-6 py-14 md:py-24">
        <div className="mb-10 text-left md:mb-16">
          <span className="inline-block text-sm font-medium uppercase tracking-wider text-text-secondary mb-3">Experience</span>
          <h2 className="section-title">경력</h2>
          <p className="section-desc">
            프론트엔드 개발자로 근무하며, 실제 사용자가 쓰는 서비스를 개발했습니다.
          </p>
        </div>

        {experience.map((exp) => (
          <div key={exp.company} className="mb-10 md:mb-16">
            <div className="mb-4">
              <span className="badge text-xs mb-2">{exp.period}</span>
              <div className="flex items-baseline gap-4 flex-wrap">
                <h3 className="text-lg font-semibold text-text">{exp.company}</h3>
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

        <Link href="/engineering/why-i-started-developing-again" className="btn">
          다시 개발을 시작한 이유
          <ArrowIcon />
        </Link>
      </section>

      <Divider />

      {/* Engineering preview (3 items only) */}
      <section id="engineering-preview" className="px-6 py-14 md:py-24">
        <div className="flex justify-between items-end gap-4 mb-8 md:mb-12">
          <div>
            <span className="inline-block text-sm font-medium uppercase tracking-wider text-text-secondary mb-3">Engineering</span>
            <h2 className="section-title mb-0">엔지니어링 글</h2>
          </div>
          <Link href="/engineering" className="inline-flex items-center gap-1 text-sm font-medium text-accent whitespace-nowrap transition-colors hover:text-accent-hover">
            전체 보기
            <ArrowIcon />
          </Link>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 md:gap-8">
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
      <section id="contact-home" className="px-6 py-14 md:py-24">
        <div className="text-center max-w-[40rem] mx-auto">
          <span className="inline-block text-sm font-medium uppercase tracking-wider text-text-secondary mb-3">Contact</span>
          <h2 className="section-title">연락하기</h2>
          <p className="contact-intro">
            함께 성장할 팀을 찾고 있습니다. 아래 채널로 연락 주세요.
          </p>
          <ul className="contact-list flex flex-col items-center gap-5 mt-10">
            <li className="contact-item flex items-center justify-center gap-4 whitespace-nowrap">
              <strong className="font-semibold text-text-secondary">Email:</strong>
              <a href="mailto:chansoo1280@gmail.com">chansoo1280@gmail.com</a>
            </li>
            <li className="contact-item flex items-center justify-center gap-4 whitespace-nowrap">
              <strong className="font-semibold text-text-secondary">GitHub:</strong>
              <ExternalLink href="https://github.com/chansoo1280">github.com/chansoo1280</ExternalLink>
            </li>
          </ul>
          <Link href="/resume" className="btn mt-10">
            이력서 보기
            <ArrowIcon />
          </Link>
        </div>
      </section>

      </main>

      <footer className="border-t border-border px-6 py-10 md:py-16 text-center text-sm text-text-muted">
        <div className="max-w-[64rem] mx-auto px-6">
          © 2026 KIM CHANSOO. All rights reserved.
        </div>
      </footer>
    </>
  )
}
