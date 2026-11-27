import { useState, useEffect } from 'react'
import './index.css'

const NAV_ITEMS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#works', label: 'Works' },
  { href: '#engineering', label: 'Engineering' },
  { href: '#contact', label: 'Contact' },
]

const PROJECTS = [
  {
    number: '01',
    year: '2026',
    status: 'In Progress',
    title: 'KIYO — Offline Password Manager',
    desc:
      '개인정보 보호를 중심으로 설계한 Android 비밀번호 관리 애플리케이션입니다. 로컬 우선 오프라인 동작과 암호화된 볼트 저장을 지원합니다.',
    tech: ['React', 'TypeScript', 'Capacitor', 'SQLCipher'],
    preview: 'KIYO 앱 프리뷰 (실제 화면 / 동작 영상 / 아키텍처 다이어그램)',
    caseStudy: '#',
  },
  {
    number: '02',
    year: '2026',
    status: 'Released',
    title: 'Side Project Name',
    desc: '프로젝트를 설명하는 한 문장. 실제 구현 결과물과 기술적 선택을 시각적으로 강조합니다.',
    tech: ['Next.js', 'TypeScript', 'Tailwind'],
    preview: '프로젝트 프리뷰 이미지 또는 스크린샷',
    caseStudy: '#',
  },
  {
    number: '03',
    year: '2025',
    status: 'Released',
    title: 'Another Project',
    desc: '제품으로서의 완성도와 지속 가능한 관리에 초점을 맞춘 소프트웨어 프로젝트입니다.',
    tech: ['React', 'Node.js', 'PostgreSQL'],
    preview: '프로젝트 프리뷰 이미지 또는 스크린샷',
    caseStudy: '#',
  },
]

const ENGINEERING_ARTICLES = [
  {
    number: '01',
    category: 'Architecture',
    title: 'Designing for maintainability',
    desc: '좋은 아키텍처는 복잡한 구조가 아니라 변경하기 쉬운 구조라고 생각합니다.',
    readTime: '5 min read',
    link: 'https://medium.com',
    sections: [
      {
        id: 'problem',
        title: '01. Problem',
        body:
          '초기 개발 속도를 우선시한 결과, 모듈 간 의존성이 복잡하게 얽히고 변경 시 범위 예측이 어려워졌습니다.',
      },
      {
        id: 'approach',
        title: '02. Approach',
        body:
          '요구사항을 명확히 정의하고, 모듈의 책임을 분리하며, 변경 범위를 통제하는 방향으로 리팩토링했습니다.',
      },
      {
        id: 'implementation',
        title: '03. Implementation',
        body:
          '실제 프로젝트의 코드 구조, 테스트, 설계 변경 사례를 정리합니다. 레이어드 아키텍처와 의존성 역전 원칙을 적용했습니다.',
      },
      {
        id: 'result',
        title: '04. Result',
        body:
          '변경에 소요되는 시간이 단축되었고, 회귀 테스트로 안정성을 확보했습니다. 여전히 개선할 대상은 모듈 경계 문서화입니다.',
      },
    ],
  },
  {
    number: '02',
    category: 'Testing',
    title: 'Testing beyond implementation',
    desc: '실제 사용 시나리오와 회귀 오류를 검증하는 방법',
    readTime: '7 min read',
    sections: [
      {
        id: 'problem',
        title: '01. Problem',
        body: '구현 완료 후에도 실제 사용 시나리오에서 예기치 못한 오류가 발생했습니다.',
      },
      {
        id: 'approach',
        title: '02. Approach',
        body: '통합 테스트와 엔드투엔드 테스트를 도입하고, 회귀 테스트를 자동화했습니다.',
      },
      {
        id: 'implementation',
        title: '03. Implementation',
        body: '테스트 파이프라인을 CI에 연동하고, 커버리지를 측정하여 사각지대를 줄였습니다.',
      },
      {
        id: 'result',
        title: '04. Result',
        body: '프로덕션 오류가 감소했고, 배포 전 검증 주기가 단축되었습니다.',
      },
    ],
  },
  {
    number: '03',
    category: 'AI Development',
    title: 'Taking ownership of AI-generated code',
    desc: 'AI가 생성한 결과물을 어떻게 검토하고 관리하는가',
    readTime: '6 min read',
    link: 'https://habr.com',
    sections: [
      {
        id: 'problem',
        title: '01. Problem',
        body:
          'AI를 활용하면 구현 속도는 빨라지지만, 코드의 복잡성과 의존성이 증가할 수 있습니다.',
      },
      {
        id: 'approach',
        title: '02. Approach',
        body:
          'AI 생성 코드를 무조건 수용하지 않고, 요구사항과 모듈 책임을 기준으로 검토합니다.',
      },
      {
        id: 'implementation',
        title: '03. Implementation',
        body:
          '코드 리뷰 체크리스트를 도입하고, ESLint 규칙으로 아키텍처 일관성을 강제합니다.',
      },
      {
        id: 'result',
        title: '04. Result',
        body:
          '기술 부채가 통제 가능한 수준으로 유지되었고, 팀 전체의 코드 소유 의식이 강화되었습니다.',
      },
    ],
  },
]

// ===== Shared UI =====
function NavBar({ activeSection, onNavClick }) {
  return (
    <nav className="nav-bar">
      <div className="brand">KIM CHANSOO</div>
      <ul className="nav-links">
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
                className={activeSection === key ? 'active' : ''}
              >
                {item.label}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

function Divider() {
  return <hr className="divider" />
}

function ExternalLink({ children, href }) {
  return (
    <a href={href} className="btn btn-external" target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

// ===== Home (landing with all content + Engineering preview 3) =====
function Home() {
  return (
    <section id="home" className="section hero">
      <div className="container">
        {/* Hero */}
        <div className="hero-inner">
          <div>
            <h1 className="hero-name">KIM CHANSOO</h1>
            <div className="hero-role">
              FRONTEND DEVELOPER · PRODUCT ENGINEER
            </div>
            <h2 className="hero-tagline">
              Building products. Making them last.
            </h2>
            <p className="hero-desc">
              아이디어를 실제 제품으로 구현하고, 지속적으로 관리할 수 있는 소프트웨어를 만듭니다.
            </p>
            <div className="hero-cta">
              <a href="#works" className="btn">
                Explore Projects
              </a>
              <a href="#" className="btn btn-external">
                Resume
              </a>
            </div>
            <div className="hero-meta">
              <span>BASED IN SOUTH KOREA</span>
              <span>AVAILABLE FOR OPPORTUNITIES</span>
            </div>
          </div>
        </div>

        <Divider />

        {/* About */}
        <section id="about-home" style={{ padding: 'var(--space-24) 0' }}>
          <div className="section-header">
            <span className="section-eyebrow">About</span>
            <h2 className="section-title">About Me</h2>
            <p className="section-desc">
              사용자 경험을 중심으로 제품을 설계하고, 간결하고 유지보수하기 쉬운 소프트웨어를 만드는 데 관심이 있습니다.
            </p>
          </div>

          <div className="about-grid">
            <div>
              <p className="about-intro">
                제품의 본질에 집중하고, 불필요한 복잡함을 제거합니다. 사용자가 제품을 직관적으로 이해하고,
                개발자가 코드를 자신 있게 변경할 수 있는 소프트웨어를 만듭니다.
              </p>

              <h3 style={{ fontSize: '1rem', fontWeight: '600', color: 'var(--text)', margin: 'var(--space-12) 0 var(--space-4)' }}>
                Development Philosophy
              </h3>
              <div className="philosophy-list">
                <div className="philosophy-item"><strong>User-centered</strong> — 사용자 경험을 중심으로 제품을 설계합니다.</div>
                <div className="philosophy-item"><strong>Simplicity</strong> — 간결하고 유지보수하기 쉬운 소프트웨어를 만듭니다.</div>
                <div className="philosophy-item"><strong>Maintainability</strong> — 변경하기 쉬운 구조를 지향합니다.</div>
                <div className="philosophy-item"><strong>Ownership</strong> — AI 생성 코드를 포함해 결과물에 책임을 집니다.</div>
              </div>
            </div>

            <div className="stack-group">
              <h3 style={{ fontSize: '1rem', fontWeight: '600', color: 'var(--text)', marginBottom: 'var(--space-4)' }}>
                Tech Stack
              </h3>
              <div className="stack-list">
                <div className="stack-item">
                  <strong>FRONTEND</strong>
                  <div className="stack-tags">
                    <span className="stack-tag">React</span>
                    <span className="stack-tag">Next.js</span>
                    <span className="stack-tag">TypeScript</span>
                    <span className="stack-tag">Tailwind</span>
                  </div>
                </div>
                <div className="stack-item">
                  <strong>BACKEND &amp; INFRASTRUCTURE</strong>
                  <div className="stack-tags">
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

        {/* Works */}
        <section id="works-home" style={{ padding: 'var(--space-24) 0' }}>
          <div className="projects-header">
            <div>
              <span className="section-eyebrow">Selected Projects</span>
              <h2 className="section-title" style={{ marginBottom: 0 }}>
                2020 — 2026
              </h2>
            </div>
            <span className="projects-range">{PROJECTS.length} projects</span>
          </div>

          <Divider />

          {PROJECTS.map((project) => (
            <div key={project.number} className="project-item">
              <div className="project-meta">
                <span className="project-number">{project.number} / {project.status}</span>
                <span className="badge">{project.year}</span>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.desc}</p>
                <div className="project-tech">
                  {project.tech.map((t) => (
                    <span key={t} className="tech-chip">{t}</span>
                  ))}
                </div>
                <div className="project-actions">
                  <a href={project.caseStudy} className="btn btn-external">
                    View Case Study
                  </a>
                </div>
              </div>
              <div className="project-preview">
                <div className="project-preview-placeholder">{project.preview}</div>
              </div>
            </div>
          ))}
        </section>

        <Divider />

        {/* Engineering preview (3 items only) */}
        <section id="engineering-preview" style={{ padding: 'var(--space-24) 0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 'var(--space-12)' }}>
            <span className="section-eyebrow">Engineering</span>
            <a href="#engineering" style={{ fontSize: '0.875rem', fontWeight: '500', color: 'var(--accent)' }}>
              View all →
            </a>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-8)' }}>
            {ENGINEERING_ARTICLES.slice(0, 3).map((article) => (
              <div key={article.number} style={{ border: '1px solid var(--border)', padding: 'var(--space-6)', borderRadius: 'var(--radius)' }}>
                <span className="eng-category" style={{ display: 'block', fontSize: '0.75rem', fontWeight: '500', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 'var(--space-3)' }}>
                  {article.category}
                </span>
                <h3 style={{ fontSize: '1.125rem', fontWeight: '600', color: 'var(--text)', marginBottom: 'var(--space-3)', lineHeight: 1.4 }}>
                  {article.title}
                </h3>
                <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 'var(--space-4)' }}>
                  {article.desc}
                </p>
                <div style={{ display: 'flex', gap: 'var(--space-4)', alignItems: 'baseline', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                  <span>{article.readTime}</span>
                </div>
                <a href="#engineering" style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: '0.875rem', fontWeight: '500', color: 'var(--accent)', marginTop: 'var(--space-3)' }}>
                  Read article →
                </a>
              </div>
            ))}
          </div>
        </section>

        <Divider />

        {/* Contact */}
        <section id="contact-home" style={{ padding: 'var(--space-24) 0' }}>
          <div className="contact-content">
            <span className="section-eyebrow">Contact</span>
            <h2 className="section-title">Get in touch</h2>
            <p className="contact-intro">
              새로운 기회와 협업을 언제나 열려 있습니다. 아래 채널로 연락 주세요.
            </p>
            <ul className="contact-list">
              <li className="contact-item">
                <strong>Email:</strong> <a href="mailto:hello@example.com">hello@example.com</a>
              </li>
              <li className="contact-item">
                <strong>GitHub:</strong>
                <ExternalLink href="https://github.com">github.com/kimchansoo ↗</ExternalLink>
              </li>
            </ul>
          </div>
        </section>
      </div>
    </section>
  )
}

// ===== Engineering (보존된 전용 페이지 컴포넌트) =====
function _Engineering() {
  return (
    <section id="engineering-page" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Engineering</span>
          <h2 className="section-title">How I build software.</h2>
          <p className="section-desc">
            Engineering principles, decisions and practices.
          </p>
        </div>

        <div className="engineering-layout">
          <nav className="eng-nav">
            <div className="eng-nav-category">PRACTICES</div>
            <ul className="eng-nav-list">
              <li><a href="#" className="active">Architecture</a></li>
              <li><a href="#">Code Quality</a></li>
              <li><a href="#">Testing</a></li>
              <li><a href="#">Maintenance</a></li>
            </ul>
            <div className="eng-nav-category" style={{ marginTop: 'var(--space-12)' }}>
              AI DEVELOPMENT
            </div>
            <ul className="eng-nav-list">
              <li><a href="#">AI Collaboration</a></li>
              <li><a href="#">Decision Making</a></li>
            </ul>
          </nav>

          <div className="eng-content">
            {ENGINEERING_ARTICLES.map((article) => (
              <div key={article.number} className="eng-article">
                <div className="eng-meta">
                  <span className="eng-number">{article.number}</span>
                  <span className="eng-category">{article.category}</span>
                </div>
                <h3 className="eng-title">{article.title}</h3>
                <p className="eng-excerpt">{article.desc}</p>
                <div style={{ display: 'flex', gap: 'var(--space-4)', alignItems: 'baseline', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                  <span>{article.readTime}</span>
                  {article.link && (
                    <ExternalLink href={article.link}>External link ↗</ExternalLink>
                  )}
                </div>
              </div>
            ))}

            <Divider style={{ margin: 'var(--space-24) 0' }} />

            {/* Article detail preview (first article expanded as example) */}
            <div className="eng-article" style={{ paddingTop: 'var(--space-8)' }}>
              <h3 className="eng-title" style={{ fontSize: '1.75rem' }}>
                Taking ownership of AI-generated code
              </h3>
              <div style={{ display: 'flex', gap: 'var(--space-4)', alignItems: 'baseline', fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: 'var(--space-6)' }}>
                <span>2026.11</span>
                <span>·</span>
                <span>7 min read</span>
              </div>

              {ENGINEERING_ARTICLES[2].sections.map((sec) => (
                <div key={sec.id} style={{ marginBottom: 'var(--space-8)' }}>
                  <h4 style={{ fontSize: '1rem', fontWeight: '600', color: 'var(--text)', marginBottom: 'var(--space-2)' }}>
                    {sec.title}
                  </h4>
                  <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>{sec.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ===== App =====
function App() {
  const [activeSection, setActiveSection] = useState('home')

  const handleNavClick = (key) => {
    setActiveSection('home')

    // 홈 내 섹션으로 스크롤
    const sectionIdMap = {
      about: 'about-home',
      works: 'works-home',
      engineering: 'engineering-preview',
      contact: 'contact-home',
    }
    const targetId = sectionIdMap[key]
    if (targetId) {
      const el = document.getElementById(targetId)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  // Hash change from direct URL navigation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '')
      if (hash && NAV_ITEMS.some((i) => i.href.replace('#', '') === hash)) {
        setActiveSection(hash)
      }
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  // 홈 내 스크롤 위치에 따라 active 섹션 업데이트
  useEffect(() => {
    const sectionIds = ['about-home', 'works-home', 'engineering-preview', 'contact-home'];

    const sections = sectionIds.map((id) => {
      const el = document.getElementById(id);
      return { id, top: el?.offsetTop ?? 0 };
    });

    const handleScroll = () => {
      const scrollY = window.scrollY + window.innerHeight * 0.2; // 뷰포트 상단 20% 기준
      let active = 'home';
      sections.forEach((s) => {
        if (scrollY >= s.top) {
          active = s.id.replace('-home', '').replace('-preview', '');
        }
      });
      setActiveSection(active);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="portfolio">
      <header>
        <NavBar activeSection={activeSection} onNavClick={handleNavClick} />
      </header>

      <main>
        <Home />
      </main>

      <footer>
        <p>&copy; 2026 KIM CHANSOO. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
