"use client"
import { useState, useEffect, useRef, type RefObject } from 'react'
import Link from 'next/link'
import type { Project, EngineeringArticle } from '../content/data-loader'
import type { ExperienceEntry } from '../content/resume'
import { ArrowIcon, DocumentIcon, BrandMark } from './_components/icon'
import { HOME_RESTORE_KEY, HOME_SCROLL_KEY } from './_components/home-scroll'
import HomeArticleDiagram from './_components/home-article-diagram'
import './home.css'

type HomeProject = Pick<Project, 'slug' | 'title' | 'desc' | 'status' | 'year' | 'tech' | 'preview' | 'image' | 'links'>
type HomeArticle = Pick<EngineeringArticle, 'slug' | 'category' | 'title' | 'desc' | 'readTime'>

interface HomeClientProps {
  projects: HomeProject[]
  engineeringArticles: HomeArticle[]
  experience: ExperienceEntry[]
}
const NAV_ITEMS = [
  { key: 'works', label: '프로젝트', id: 'works-home' },
  { key: 'about', label: '소개', id: 'about-home' },
  { key: 'experience', label: '경력', id: 'experience-home' },
  { key: 'engineering', label: '엔지니어링', id: 'engineering-preview' },
  { key: 'contact', label: '연락하기', id: 'contact-home' },
] as const
type SectionKey = 'home' | typeof NAV_ITEMS[number]['key']
type NavProps = { onNavClick: (key: SectionKey) => void }
const BASE_PATH = '/Portfolio'
const sectionIdMap = new Map<string, string>(NAV_ITEMS.map(({ key, id }) => [key, id]))
function scrollToKey(key: string, behavior: ScrollBehavior) {
  const target = document.getElementById(sectionIdMap.get(key) ?? key)
  if (key === 'home') window.scrollTo({ top: 0, behavior })
  else if (target) target.scrollIntoView({ behavior, block: 'start' })
}
const scrollBehavior = (): ScrollBehavior =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
let cameBackViaHistory = false
if (typeof window !== 'undefined') window.addEventListener('popstate', () => { cameBackViaHistory = true })

function NavBar({ onNavClick, preferredSection, selectionRef }: NavProps & {
  preferredSection: RefObject<SectionKey>
  selectionRef: RefObject<((key: SectionKey) => void) | null>
}) {
  const [activeSection, setActiveSection] = useState<SectionKey>('home')
  useEffect(() => {
    selectionRef.current = setActiveSection
    let sections: { key: SectionKey; top: number }[] = []
    let navHeight = 0
    let pageHeight = 0
    let frame = 0
    let disposed = false
    const selectVisible = () => {
      frame = 0
      const y = window.scrollY
      const marker = y + navHeight + (window.innerHeight - navHeight) * 0.2
      const visible = sections.filter(section => marker >= section.top)
      const last = visible.at(-1)
      const peers = last ? visible.filter(section => Math.abs(section.top - last.top) < 8) : []
      const preferred = peers.find(section => section.key === preferredSection.current)
      const active = preferred?.key ?? peers[0]?.key ?? 'home'
      const atBottom = y + window.innerHeight >= pageHeight - 10
      setActiveSection(atBottom ? 'contact' : active)
    }
    const schedule = () => {
      if (!frame && !disposed) frame = requestAnimationFrame(selectVisible)
    }
    const header = document.querySelector('.home-header')
    const nodes = NAV_ITEMS.flatMap(({key, id}) => {
      const el = document.getElementById(id)
      return el ? [{ key, el }] : []
    })
    // Read geometry only on layout changes, never on every scroll event.
    const measure = () => {
      if (disposed) return
      const y = window.scrollY
      sections = nodes.map(({key, el}) => ({key, top: el.getBoundingClientRect().top + y})).sort((a,b) => a.top-b.top)
      navHeight = header?.clientHeight ?? 0
      pageHeight = document.documentElement.scrollHeight
      schedule()
    }
    const observer = new ResizeObserver(measure)
    observer.observe(document.body)
    if (header) observer.observe(header)
    for (const {el} of nodes) observer.observe(el)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', measure)
    void document.fonts.ready.then(measure)
    measure()
    return () => {
      disposed = true
      selectionRef.current = null
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', measure)
    }
  }, [preferredSection, selectionRef])
  return (
    <nav className="home-nav" aria-label="주 메뉴">
      <div className="home-container home-nav-inner">
        <a href="#home" className="home-brand" aria-label="KIM CHANSOO 포트폴리오 처음으로" aria-current={activeSection === 'home' ? 'location' : undefined}
          onClick={(event) => { event.preventDefault(); onNavClick('home') }}>
          <BrandMark className="home-brand-mark" />
          <h1>KIM CHANSOO<span aria-hidden="true">.</span></h1>
        </a>
        <ul className="home-nav-list">
          {NAV_ITEMS.map(({ key, label }) => (
            <li key={key}><a href={'#' + key} aria-current={activeSection === key ? 'location' : undefined}
                onClick={(event) => { event.preventDefault(); onNavClick(key) }}>{label}</a></li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

function ScrollTopButton({ onClick }: { onClick: () => void }) {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const update = () => setVisible(window.scrollY > window.innerHeight * 0.6)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  return (
    <button className="scroll-top" data-hidden={!visible} type="button" aria-label="맨 위로" tabIndex={visible ? 0 : -1} onClick={onClick}>
      <ArrowIcon direction="up" />
    </button>
  )
}

const BUILD_STEPS = [
  { label: 'Define', title: '문제 정의', description: '사용자의 불편과 요구사항' },
  { label: 'Build', title: '설계 · 구현', description: '프론트엔드, 서버, DB' },
  { label: 'Verify', title: '검증 · 판단', description: '테스트, CI, 코드 리뷰' },
  { label: 'Ship', title: '배포 · 운영', description: '자동 배포와 운영 점검' },
]

function Hero({ onNavClick }: Pick<NavProps, 'onNavClick'>) {
  return (
    <section className="home-hero" aria-labelledby="home-tagline">
      <div className="home-hero-copy">
        <p className="home-hero-identity">김찬수 · 프론트엔드 개발자 · 프로덕트 엔지니어</p>
        <p id="home-tagline" className="home-hero-tagline"><span>문제를 정의하고,</span><span><strong>끝까지 해결</strong>합니다.</span></p>
        <p className="home-hero-desc">프론트엔드를 중심으로 백엔드와 배포,<br className="home-desktop-break" /> 출시 후 운영까지 책임집니다.</p>
        <div className="home-actions">
          <a href="#works" className="home-button home-button-primary" onClick={(event) => { event.preventDefault(); onNavClick('works') }}>프로젝트 보기 <ArrowIcon /></a>
          <Link prefetch={false} href="/resume" className="home-button home-button-outline">이력서 보기 <DocumentIcon /></Link>
        </div>
        <p className="home-meta"><span>대한민국, 서울</span><span aria-hidden="true">·</span><a href="#contact" onClick={(event) => { event.preventDefault(); onNavClick('contact') }}>협업 및 채용 제안 환영</a></p>
      </div>
      <div className="home-build">
        <div className="home-build-label" lang="en">How I Build</div>
        <h2>개발 과정</h2>
        <ol className="home-build-steps">
          {BUILD_STEPS.map((step, index) => (
            <li key={step.label}><small lang="en">{index + 1} / {step.label}</small><strong>{step.title}</strong><span>{step.description}</span></li>
          ))}
        </ol>
        <div className="home-build-footer"><strong>AI 협업</strong><Link prefetch={false} href="/engineering/developing-with-ai">AI와 협업하는 개발 방식 <ArrowIcon /></Link></div>
      </div>
    </section>
  )
}

interface Spotlight {
  category: string
  title: [string, string]
  summary: string
  headline: string
  description: string
  screenshot: string
  screenshotAlt: string
  screenshotWidth: number
  screenshotHeight: number
  tone: 'violet' | 'green'
}
const SPOTLIGHTS: Partial<Record<string, Spotlight>> = {
  kiyo: {
    category: 'Offline-first', title: ['KIYO', '비밀번호 관리자'],
    summary: '네트워크 권한 없이 오직 기기 안에 안전하게 보관', headline: 'Android의 보안과 사용성',
    description: 'PIN 기반 암호화 볼트, 시스템 자동완성, 생체인증을 지원하는 오프라인 앱.',
    screenshot: '/works/kiyo/phone-01-account-list.png', screenshotAlt: 'KIYO 계정 목록 실제 화면', screenshotWidth: 1080, screenshotHeight: 1920, tone: 'violet',
  },
  priceview: {
    category: 'Data product', title: ['알고싶은', '서울물가'],
    summary: '서울 전체와 25개 자치구 생필품 가격의 변화', headline: '공공데이터를 실제 서비스로',
    description: '매주 가격 자료를 자동 수집·집계해 최근 4주와 직전 4주 평균을 비교.',
    screenshot: '/works/priceview/phone-03-district-comparison.png', screenshotAlt: '서울물가 자치구별 가격 비교 실제 화면', screenshotWidth: 780, screenshotHeight: 1386, tone: 'green',
  },
}

function ProjectCard({ project }: { project: HomeProject }) {
  const spotlight = SPOTLIGHTS[project.slug]
  return (
    <article className="home-project">
      <div className={'home-showcase home-showcase-' + (spotlight?.tone ?? 'violet')}>
        <div className="home-showcase-copy">
          <p lang="en">{spotlight?.category ?? 'Project'}</p>
          <h3 aria-label={project.title}>{spotlight ? spotlight.title.map((part) => <span key={part}>{part}</span>) : project.title}</h3>
          {spotlight && <div className="home-showcase-summary">{spotlight.summary}</div>}
        </div>
        {spotlight ? (
          <div className="home-phone"><img src={BASE_PATH + spotlight.screenshot.replace(/\.png$/, '-280.webp')} srcSet={BASE_PATH + spotlight.screenshot.replace(/\.png$/, '-280.webp') + ' 280w, ' + BASE_PATH + spotlight.screenshot.replace(/\.png$/, '-420.webp') + ' 420w'} sizes="(max-width: 639px) 92px, (max-width: 767px) 96px, (max-width: 1050px) 120px, 140px" width={spotlight.screenshotWidth} height={spotlight.screenshotHeight} loading="lazy" decoding="async" alt={spotlight.screenshotAlt} /></div>
        ) : project.image ? (
          <img className="home-showcase-fallback" src={BASE_PATH + project.image} alt={project.preview} loading="lazy" />
        ) : null}
      </div>
      <div className="home-project-info">
        <div className="home-project-title"><strong>{spotlight?.headline ?? project.title}</strong><span className="home-project-status">{project.status === 'In Progress' ? '개발 중' : project.status === 'Released' ? '출시' : project.status} · {project.year}</span></div>
        <p>{spotlight?.description ?? project.desc}</p>
        <ul className="home-tags" aria-label="사용 기술">{project.tech.map((tech) => <li key={tech}>{tech}</li>)}</ul>
        <div className="home-project-links">
          <Link prefetch={false} href={'/works/' + project.slug}>프로젝트 상세 보기 <ArrowIcon /></Link>
          <div className="home-external-links">
            {project.links?.filter((link) => project.slug !== 'kiyo' || link.label === 'Google Play').map((link) => <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">{link.label} <ArrowIcon direction="up-right" /></a>)}
          </div>
        </div>
      </div>
    </article>
  )
}
function Works({ projects }: { projects: HomeProject[] }) {
  return (
    <section id="works-home" className="home-section" aria-labelledby="works-title" tabIndex={-1}>
      <div className="home-section-head">
        <div><p className="home-section-label" lang="en">Selected Works</p><h2 id="works-title">프로젝트</h2></div>
        <p>기획부터 개발·운영까지 직접 진행한 프로젝트 <strong>{projects.length}개</strong></p>
      </div>
      <div className="home-project-grid">{projects.map((project) => <ProjectCard key={project.slug} project={project} />)}</div>
    </section>
  )
}

const PRINCIPLES = [
  { title: '사용자 중심', description: '실제로 겪는 불편을 기준으로 개선' },
  { title: '자동화', description: '반복 업무는 도구에, 판단은 개발자에게' },
  { title: '지속 가능성 · 성장', description: '기능 수보다 완성도와 지속적인 학습에 집중' },
  { title: '오너십', description: 'AI 생성 코드를 포함해 결과에 책임' },
]
const HOME_STACK = ['React', 'TypeScript', 'Capacitor', 'GitHub Actions']
function About() {
  return (
    <section id="about-home" aria-labelledby="about-title" tabIndex={-1}>
      <p className="home-section-label" lang="en">About</p><h2 id="about-title">개발 철학</h2>
      <p className="home-about-intro">사용자가 실제로 쓰는 기능을 만들고, 반복 작업은 AI와 자동화에 맡겨 더 중요한 결정에 시간을 씁니다.</p>
      <ul className="home-principles" aria-label="개발 철학">
        {PRINCIPLES.map((principle) => (
          <li key={principle.title}><strong>{principle.title}</strong><p>{principle.description}</p></li>
        ))}
      </ul>
      <ul className="home-tags" aria-label="기술 스택">{HOME_STACK.map((tech) => <li key={tech}>{tech}</li>)}</ul>
    </section>
  )
}

const CAREER_SUMMARY: Partial<Record<string, { title: string; description: string }>> = {
  '대한체육회 체육단체 혁신평가 결과조회 개발': { title: '대한체육회 혁신평가 결과조회', description: 'Chart.js 시각화 · A4 인쇄 화면 구현' },
  '이천선수촌 숙소배정 시스템 개발': { title: '이천선수촌 숙소배정 시스템', description: '날짜·객실·침대별 그리드와 기간 선택 기능' },
  '스포츠다이어리 앱 - 대한유도회 실시간 경기영상 조회 기능 추가': { title: '대한유도회 실시간 경기 영상 조회', description: '경기 시간과 YouTube 재생 시간 동기화' },
  '한체대 경기력 향상 통합관리 시스템 개발': { title: '한체대 경기력 향상 통합관리', description: '훈련 일정·식단 등 업무 화면 및 모바일 조회' },
}
function Experience({ experience }: { experience: ExperienceEntry[] }) {
  return (
    <section id="experience-home" aria-labelledby="experience-title" tabIndex={-1}>
      <p className="home-section-label" lang="en">Experience</p><h2 id="experience-title">실무 경력</h2>
      <ol className="home-timeline">
        {experience.map((exp) => (
          <li key={exp.company}>
            <p className="home-experience-period">{exp.period} <span>· {exp.role}</span></p><h3>{exp.company}</h3>
            <ul>{exp.projects.map((project) => <li key={project.name}><strong title={project.name}>{CAREER_SUMMARY[project.name]?.title ?? project.name}</strong><span>{CAREER_SUMMARY[project.name]?.description ?? project.details[0]}</span><small className="sr-only">{project.period}</small></li>)}</ul>
          </li>
        ))}
      </ol>
      <div className="home-experience-links"><Link prefetch={false} href="/resume">이력서에서 자세히 보기 <DocumentIcon /></Link></div>
    </section>
  )
}

const HOME_ARTICLE_DESCRIPTIONS: Partial<Record<string, string>> = {
  'why-i-started-developing-again': 'AI와 협업하며 더 넓은 역할을 수행할 수 있는 가능성을 봤습니다.',
  'developing-with-ai': '개발자의 전문성을 대체하지 않고 더 넓은 영역으로 확장합니다.',
  'trusting-ai-output': '스펙으로 방향을 통제하고 결과물을 여러 단계에 걸쳐 검증합니다.',
}
function ArticleCard({ article }: { article: HomeArticle }) {
  return (
    <article className="home-article">
      <HomeArticleDiagram slug={article.slug} />
      <div className="home-article-body">
        <p className="home-category" lang="en">{article.category}</p><h3>{article.title}</h3>
        <p className="home-article-desc">{HOME_ARTICLE_DESCRIPTIONS[article.slug] ?? article.desc}</p>
        <div className="home-article-footer"><span>{article.readTime}</span><Link prefetch={false} href={'/engineering/' + article.slug} aria-label={article.title + ' 글 읽기'}>글 읽기 <ArrowIcon /></Link></div>
      </div>
    </article>
  )
}
function Engineering({ articles }: { articles: HomeArticle[] }) {
  return (
    <section id="engineering-preview" className="home-section" aria-labelledby="engineering-title" tabIndex={-1}>
      <div className="home-section-head"><div><p className="home-section-label" lang="en">Engineering</p><h2 id="engineering-title">개발 방식</h2></div><Link prefetch={false} className="home-inline-link" href="/engineering">전체 보기 <ArrowIcon /></Link></div>
      <div className="home-articles">{articles.map((article) => <ArticleCard key={article.slug} article={article} />)}</div>
    </section>
  )
}
function Contact() {
  return (
    <section id="contact-home" className="home-contact" aria-labelledby="contact-title" tabIndex={-1}>
      <div><p className="home-section-label" lang="en">Contact</p><h2 id="contact-title">함께 성장할 팀을 찾고 있습니다.</h2>
        <div className="home-contact-links"><a href="mailto:chansoo1280@gmail.com">chansoo1280@gmail.com</a><a href="https://github.com/chansoo1280" target="_blank" rel="noopener noreferrer">github.com/chansoo1280 <ArrowIcon direction="up-right" /></a></div>
      </div>
      <a className="home-button home-button-contact" href="mailto:chansoo1280@gmail.com">연락하기 <ArrowIcon direction="up-right" /></a>
    </section>
  )
}

export default function HomeClient({ projects, engineeringArticles, experience }: HomeClientProps) {
  const preferredSection = useRef<SectionKey>('home')
  const selectionRef = useRef<((key: SectionKey) => void) | null>(null)
  const handleNavClick = (key: SectionKey) => {
    preferredSection.current = key
    selectionRef.current?.(key)
    window.history.replaceState(null, '', '#' + key)
    const target = document.getElementById(sectionIdMap.get(key) ?? key)
    target?.focus({ preventScroll: true })
    scrollToKey(key, scrollBehavior())
  }
  // 고정 메뉴가 제목을 덮지 않도록 실제 높이를 반영합니다.
  useEffect(() => {
    const header = document.querySelector('.home-header')
    if (!header) return
    const update = () => document.documentElement.style.setProperty('--nav-height', header.clientHeight + 'px')
    update()
    const observer = new ResizeObserver(update)
    observer.observe(header)
    return () => {
      observer.disconnect()
      document.documentElement.style.removeProperty('--nav-height')
    }
  }, [])
  // 기존 해시 주소와 상세 페이지에서 돌아왔을 때의 스크롤 복원 동작 유지.
  useEffect(() => {
    const handleHash = () => {
      const key = window.location.hash.slice(1)
      const section = NAV_ITEMS.find((item) => item.key === key || item.id === key)
      if (section) {
        preferredSection.current = section.key
        scrollToKey(section.key, 'instant')
      } else if (key === 'home') scrollToKey('home', 'instant')
    }
    const savedY = sessionStorage.getItem(HOME_SCROLL_KEY)
    const wantsRestore = cameBackViaHistory || sessionStorage.getItem(HOME_RESTORE_KEY) === '1'
    sessionStorage.removeItem(HOME_RESTORE_KEY)
    if (wantsRestore && savedY !== null) window.scrollTo({ top: Number(savedY), behavior: 'instant' })
    else handleHash()
    cameBackViaHistory = false
    const saveScroll = () => sessionStorage.setItem(HOME_SCROLL_KEY, String(window.scrollY))
    window.addEventListener('hashchange', handleHash)
    document.addEventListener('click', saveScroll, true)
    return () => {
      window.removeEventListener('hashchange', handleHash)
      document.removeEventListener('click', saveScroll, true)
    }
  }, [])
  return (
    <div className="home-shell">
      <ScrollTopButton onClick={() => handleNavClick('home')} />
      <header className="home-header"><NavBar preferredSection={preferredSection} selectionRef={selectionRef} onNavClick={handleNavClick} /></header>
      <main id="home" className="home-container home-main" tabIndex={-1}>
        <Hero onNavClick={handleNavClick} /><Works projects={projects} />
        <div className="home-section home-about-experience"><About /><Experience experience={experience} /></div>
        <Engineering articles={engineeringArticles} /><Contact />
      </main>
      <footer className="home-container home-footer"><strong>KIM CHANSOO.</strong><span>© 2026 KIM CHANSOO. All rights reserved.</span></footer>
    </div>
  )
}
