import { useState, useEffect } from 'react'
import './index.css'

const NAV_ITEMS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#works', label: 'Works' },
  { href: '#engineering', label: 'Engineering' },
  { href: '#contact', label: 'Contact' },
]

const EXPERIENCE = [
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
      <div className="brand">포트폴리오</div>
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
              프론트엔드 개발자 · 프로덕트 엔지니어
            </div>
            <h2 className="hero-tagline">
              제품을 만들고, 오래 지속되게 합니다.
            </h2>
            <p className="hero-desc">
              아이디어를 실제 제품으로 구현하고, 지속적으로 관리할 수 있는 소프트웨어를 만듭니다.
            </p>
            <div className="hero-cta">
              <a href="#works-home" className="btn">
                프로젝트 보기
              </a>
              <a href="#experience-home" className="btn btn-external">
                경력 보기
              </a>
            </div>
            <div className="hero-meta">
              <span>대한민국 기반</span>
              <span>협업 및 채용 제안 환영</span>
            </div>
          </div>
        </div>
        <Divider />

        {/* About */}
        <section id="about-home" style={{ padding: 'var(--space-24) 0' }}>
          <div className="section-header">
            <span className="section-eyebrow">About</span>
            <h2 className="section-title">소개</h2>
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
                개발 철학
              </h3>
              <div className="philosophy-list">
                <div className="philosophy-item"><strong>사용자 중심</strong> — 사용자 경험을 중심으로 제품을 설계합니다.</div>
                <div className="philosophy-item"><strong>단순함</strong> — 간결하고 유지보수하기 쉬운 소프트웨어를 만듭니다.</div>
                <div className="philosophy-item"><strong>유지보수성</strong> — 변경하기 쉬운 구조를 지향합니다.</div>
                <div className="philosophy-item"><strong>오너십</strong> — AI 생성 코드를 포함해 결과물에 책임을 집니다.</div>
              </div>
            </div>

            <div className="stack-group">
              <h3 style={{ fontSize: '1rem', fontWeight: '600', color: 'var(--text)', marginBottom: 'var(--space-4)' }}>
                기술 스택
              </h3>
              <div className="stack-list">
                <div className="stack-item">
                  <strong>프론트엔드</strong>
                  <div className="stack-tags">
                    <span className="stack-tag">React</span>
                    <span className="stack-tag">Next.js</span>
                    <span className="stack-tag">TypeScript</span>
                    <span className="stack-tag">Tailwind</span>
                  </div>
                </div>
                <div className="stack-item">
                  <strong>백엔드 & 인프라</strong>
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

        {/* Experience */}
        <section id="experience-home" style={{ padding: 'var(--space-24) 0' }}>
          <div className="section-header">
            <span className="section-eyebrow">Experience</span>
            <h2 className="section-title">경력</h2>
            <p className="section-desc">
              2020년부터 프론트엔드 개발자로 근무하며 다양한 도메인의 서비스 개발을 주도했습니다.
            </p>
          </div>

          {EXPERIENCE.map((exp) => (
            <div key={exp.company} className="experience-item" style={{ marginBottom: 'var(--space-16)' }}>
              <div className="experience-header" style={{ marginBottom: 'var(--space-4)' }}>
                <span className="badge" style={{ fontSize: '0.875rem', marginBottom: 'var(--space-2)' }}>{exp.period}</span>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 'var(--space-4)', flexWrap: 'wrap' }}>
                  <h3 className="experience-company" style={{ fontSize: '1.125rem', fontWeight: '600', color: 'var(--text)' }}>{exp.company}</h3>
                  <span className="experience-role" style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)' }}>{exp.role}</span>
                </div>
              </div>
              <ul className="experience-project-list" style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                {exp.projects.map((proj, idx) => (
                  <li key={idx} style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'baseline', gap: 'var(--space-3)' }}>
                    <span style={{ fontSize: '0.8125rem', fontWeight: '500', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>{proj.period}</span>
                    <span style={{ color: 'var(--text)' }}>{proj.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <Divider />
        <section id="works-home" style={{ padding: 'var(--space-24) 0' }}>
          <div className="projects-header">
            <div>
              <span className="section-eyebrow">Works</span>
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
                    상세 보기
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
              전체 보기 →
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
                  글 읽기 →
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
            <h2 className="section-title">연락하기</h2>
            <p className="contact-intro">
              새로운 기회와 협업을 언제나 열려 있습니다. 아래 채널로 연락 주세요.
            </p>
            <ul className="contact-list">
              <li className="contact-item">
                <strong>Email:</strong> <a href="mailto:chansoo1280@naver.com">chansoo1280@naver.com</a>
              </li>
              <li className="contact-item">
                <strong>GitHub:</strong>
                <ExternalLink href="https://github.com/chansoo1280">github.com/chansoo1280</ExternalLink>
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
                    <ExternalLink href={article.link}>외부 링크 ↗</ExternalLink>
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
      experience: 'experience-home',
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
    const sectionIds = ['about-home', 'experience-home', 'works-home', 'engineering-preview', 'contact-home'];

    const sections = sectionIds.map((id) => {
      const el = document.getElementById(id);
      return { id, top: el?.offsetTop ?? 0 };
    });

    const handleScroll = () => {
      const scrollY = window.scrollY + window.innerHeight * 0.2; // 뷰포트 상단 20% 기준
      
      // 페이지 맨 아래 도달 시 마지막 섹션 강제 활성화 (브라우저 호환성 위해 body도 체크)
      const scrollHeight = Math.max(
        document.documentElement.scrollHeight,
        document.body.scrollHeight
      );
      const isAtBottom = window.scrollY + window.innerHeight >= scrollHeight - 10;
      
      let active = 'home';
      sections.forEach((s) => {
        if (scrollY >= s.top) {
          active = s.id.replace('-home', '').replace('-preview', '');
        }
      });
      
      if (isAtBottom) {
        active = 'contact';
      }
      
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
