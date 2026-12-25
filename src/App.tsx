import { useEffect, useMemo, useRef, useState } from 'react'
import {
  advisory,
  cases,
  contacts,
  currentRoles,
  education,
  heroStats,
  metrics,
  navLinks,
  organisations,
  priorRoles,
  profile,
  resumeHref,
  resumeName,
  sectionIds,
  sectionLabels,
  type CaseStudy,
} from './data'
import { CaseVisual } from './visuals'

function ArrowIcon() {
  return (
    <svg className="arrow-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 19 19 5M5 5h14v14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])
  return reduced
}

function HeroCanvas({ reduced }: { reduced: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return

    let frame = 0
    let width = 0
    let height = 0
    const particles = Array.from({ length: 48 }, (_, index) => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.4 + (index % 5) * 0.18,
      s: 0.00015 + (index % 7) * 0.00004,
    }))

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = Math.floor(width * ratio)
      canvas.height = Math.floor(height * ratio)
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
    }

    const draw = (time: number) => {
      context.clearRect(0, 0, width, height)
      const glow = context.createRadialGradient(width * 0.78, height * 0.42, 20, width * 0.78, height * 0.42, width * 0.42)
      glow.addColorStop(0, 'rgba(255,152,0,0.16)')
      glow.addColorStop(1, 'rgba(0,0,0,0)')
      context.fillStyle = glow
      context.fillRect(0, 0, width, height)

      context.strokeStyle = 'rgba(255,179,77,0.07)'
      context.lineWidth = 1
      for (let i = 0; i < 7; i += 1) {
        context.beginPath()
        const offset = reduced ? i * 28 : i * 28 + Math.sin(time / 2400 + i) * 10
        for (let x = 0; x <= width; x += 16) {
          const y = height * 0.62 + Math.sin(x / 90 + i) * 18 + offset
          if (x === 0) context.moveTo(x, y)
          else context.lineTo(x, y)
        }
        context.stroke()
      }

      particles.forEach((particle) => {
        if (!reduced) particle.y = (particle.y + particle.s) % 1
        context.fillStyle = 'rgba(255,208,145,0.28)'
        context.beginPath()
        context.arc(particle.x * width, particle.y * height, particle.r, 0, Math.PI * 2)
        context.fill()
      })

      if (!reduced) frame = requestAnimationFrame(draw)
    }

    resize()
    draw(0)
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
    }
  }, [reduced])

  return <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />
}

function CountUp({
  target,
  suffix,
  reduced,
}: {
  target: number
  suffix: string
  reduced: boolean
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const [value, setValue] = useState(0)
  const shown = reduced ? target : value

  useEffect(() => {
    if (reduced) return
    const node = ref.current
    if (!node) return
    let frame = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        observer.disconnect()
        const start = performance.now()
        const duration = 1100
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / duration)
          const eased = 1 - (1 - progress) ** 3
          setValue(Math.round(target * eased))
          if (progress < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.4 },
    )
    observer.observe(node)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [reduced, target])

  return (
    <span ref={ref}>
      {shown}
      {suffix}
    </span>
  )
}

function CaseModal({
  item,
  onClose,
}: {
  item: CaseStudy
  onClose: () => void
}) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div className="modal-root" role="presentation" onClick={onClose}>
      <article
        className="case-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="case-modal-head">
          <p className="eyebrow">
            <i />
            {item.tab}
          </p>
          <button ref={closeRef} type="button" className="modal-close" onClick={onClose}>
            Close
          </button>
        </header>
        <h2 id="case-modal-title">{item.title}</h2>
        <p className="case-modal-meta">
          {item.role} · {item.year}
        </p>
        <div className="case-modal-grid">
          <section>
            <h3>Scope</h3>
            <p>{item.scope}</p>
          </section>
          <section>
            <h3>What was built</h3>
            <ul>
              {item.built.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </section>
          <section>
            <h3>Outcome</h3>
            <p>{item.outcome}</p>
          </section>
        </div>
      </article>
    </div>
  )
}

export default function App() {
  const reduced = usePrefersReducedMotion()
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<(typeof sectionIds)[number]>('home')
  const [openCase, setOpenCase] = useState<string | null>(null)
  const portraitRef = useRef<HTMLDivElement>(null)
  const selectedCase = useMemo(() => cases.find((item) => item.id === openCase) ?? null, [openCase])

  useEffect(() => {
    const nodes = sectionIds
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => Boolean(node))
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target.id) setActiveSection(visible.target.id as (typeof sectionIds)[number])
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.15, 0.35, 0.6] },
    )
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const reveals = document.querySelectorAll<HTMLElement>('[data-reveal]')
    if (reduced) {
      reveals.forEach((node) => node.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.16 },
    )
    reveals.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [reduced])

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>('[data-light]')
      document.querySelectorAll<HTMLElement>('[data-light]').forEach((card) => {
        if (card !== target) card.style.setProperty('--light-opacity', '0')
      })
      if (!target) return
      const box = target.getBoundingClientRect()
      target.style.setProperty('--light-x', `${event.clientX - box.left}px`)
      target.style.setProperty('--light-y', `${event.clientY - box.top}px`)
      target.style.setProperty('--light-opacity', '1')
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  useEffect(() => {
    if (reduced) return
    const node = portraitRef.current
    if (!node) return
    const fine = window.matchMedia('(pointer: fine)').matches
    if (!fine) return
    const onMove = (event: PointerEvent) => {
      const box = node.getBoundingClientRect()
      const x = ((event.clientX - box.left) / box.width - 0.5) * 10
      const y = ((event.clientY - box.top) / box.height - 0.5) * 8
      node.style.setProperty('--portrait-x', `${x}px`)
      node.style.setProperty('--portrait-y', `${y}px`)
    }
    const onLeave = () => {
      node.style.setProperty('--portrait-x', '0px')
      node.style.setProperty('--portrait-y', '0px')
    }
    window.addEventListener('pointermove', onMove)
    node.addEventListener('pointerleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      node.removeEventListener('pointerleave', onLeave)
    }
  }, [reduced])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site">
      <a className="skip-link" href="#home">
        Skip to content
      </a>

      <nav className="rail" aria-label="Site">
        <a className="monogram" href="#home" aria-label="Yaxay Gajjar home">
          YG
        </a>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          onClick={() => setMenuOpen((value) => !value)}
        >
          <span className="menu-lines" aria-hidden="true">
            <i />
            <i />
          </span>
          <span>Menu</span>
        </button>
        <span className="rail-section">{sectionLabels[activeSection]}</span>
      </nav>

      <header className="mobile-bar">
        <a className="monogram" href="#home" aria-label="Yaxay Gajjar home">
          YG
        </a>
        <button
          type="button"
          className="menu-toggle mobile-menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          onClick={() => setMenuOpen((value) => !value)}
        >
          <span className="menu-lines" aria-hidden="true">
            <i />
            <i />
          </span>
          <span>Menu</span>
        </button>
      </header>

      <div
        id="site-menu"
        className={`menu-overlay${menuOpen ? ' is-open' : ''}`}
        hidden={!menuOpen}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
      >
        <div className="menu-inner">
          <div className="menu-top">
            <a className="monogram" href="#home" onClick={closeMenu} aria-label="Yaxay Gajjar home">
              YG
            </a>
            <button type="button" className="menu-close" onClick={closeMenu}>
              Close
            </button>
          </div>
          <div className="menu-layout">
            <div className="menu-intro">
              <p className="eyebrow">
                <i />
                GROUP CHRO
              </p>
              <h2>
                HR systems for <span>multi-company groups</span> in Gujarat and Maharashtra.
              </h2>
              <p>
                Group CHRO at AtomSource Industries and founder of PeopleAxis Advisory. Direct contact for group HR
                or advisory work.
              </p>
              <a href={`mailto:${contacts.chroEmail}`}>{contacts.chroEmail}</a>
              <a href={contacts.chroPhoneHref}>{contacts.chroPhone}</a>
            </div>
            <div className="menu-links">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  {...('external' in link && link.external
                    ? { target: link.id === 'linkedin' ? '_blank' : undefined, rel: 'noreferrer' }
                    : {})}
                  onClick={closeMenu}
                >
                  <span>{link.number}</span>
                  {link.label}
                  <ArrowIcon />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <main>
        <section className="hero" id="home">
          <HeroCanvas reduced={reduced} />
          <p className="wordmark" aria-hidden="true">
            YAXAY GAJJAR
          </p>
          <div className="shell hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">
                <b />
                {profile.eyebrow}
              </p>
              <h1>
                {profile.headline.map((line, index) => (
                  <span key={line} className={index === 2 ? 'accent' : undefined}>
                    {line}
                  </span>
                ))}
              </h1>
              <p className="hero-intro">{profile.intro}</p>
              <div className="hero-stats">
                {heroStats.map((stat) => (
                  <div key={stat.label}>
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>
              <div className="hero-actions">
                <a className="btn btn-fill" href="#signature-work">
                  View Work
                  <ArrowIcon />
                </a>
                <a className="btn btn-line" href={resumeHref} download={resumeName}>
                  Download Resume
                  <ArrowIcon />
                </a>
              </div>
            </div>
            <div className="portrait-stage" ref={portraitRef}>
              <div className="portrait-rim" />
              <img src="/yaxay-gajjar.png" alt="Portrait of Yaxay Gajjar" width={800} height={800} />
            </div>
          </div>
          <a className="scroll-cue" href="#impact">
            scroll
          </a>
        </section>

        <section className="section" id="impact">
          <div className="shell">
            <header className="section-head" data-reveal>
              <p className="eyebrow">
                <i />
                IMPACT
              </p>
              <h2>From single-site teams to multi-vertical groups.</h2>
            </header>
            <ul className="metric-row" data-reveal>
              {metrics.map((metric) => (
                <li key={metric.label} data-light>
                  <strong>
                    <CountUp target={metric.target} suffix={metric.suffix} reduced={reduced} />
                  </strong>
                  <span>{metric.label}</span>
                  {metric.note ? <small>{metric.note}</small> : null}
                </li>
              ))}
            </ul>
          </div>
          <div className="marquee-block" data-reveal>
            <p className="eyebrow marquee-label">
              <i />
              ORGANISATIONS SERVED
            </p>
            <div className="marquee" aria-label="Organisations served">
              <div className="marquee-track">
                {[0, 1].map((copy) => (
                  <div className="marquee-group" key={copy} aria-hidden={copy === 1}>
                    {organisations.map((name) => (
                      <span key={`${copy}-${name}`}>{name}</span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section work-section" id="signature-work">
          <div className="shell">
            <header className="section-head" data-reveal>
              <p className="eyebrow">
                <i />
                SELECTED WORK
              </p>
              <h2>Systems built for scale and compliance.</h2>
            </header>
            <div className="work-stack">
              {cases.map((item, index) => (
                <article
                  className={`stack-card stack-card--${item.tone}`}
                  key={item.id}
                  style={{ ['--stack-index' as string]: index }}
                >
                  <div className="stack-panel" data-light>
                    <span className="stack-tab">{item.tab}</span>
                    <span className="stack-number" aria-hidden="true">
                      {item.index}
                    </span>
                    <div className="stack-copy">
                      <p className="stack-category">{item.category}</p>
                      <h3>{item.title}</h3>
                      <p>{item.summary}</p>
                      <p className="stack-role">
                        {item.role}
                        <span> / </span>
                        {item.year}
                      </p>
                      <button type="button" className="btn btn-fill" onClick={() => setOpenCase(item.id)}>
                        View Case Study
                        <ArrowIcon />
                      </button>
                    </div>
                    <div className="stack-art">
                      <CaseVisual id={item.id} title={`${item.title} system view`} />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="advisory">
          <div className="shell">
            <header className="section-head split-head" data-reveal>
              <div>
                <p className="eyebrow">
                  <i />
                  {advisory.eyebrow}
                </p>
                <h2>{advisory.heading}</h2>
              </div>
              <p>{advisory.intro}</p>
            </header>
            <div className="advisory-grid">
              {advisory.services.map((service) => (
                <article key={service.number} data-reveal data-light>
                  <span>{service.number}</span>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <a href={service.href}>
                    {service.label}
                    <ArrowIcon />
                  </a>
                </article>
              ))}
            </div>
            <p className="advisory-cta" data-reveal>
              Advisory enquiries:{' '}
              <a href={`mailto:${contacts.advisoryEmail}`}>{contacts.advisoryEmail}</a>
              {' · '}
              <a href={contacts.whatsapp} target="_blank" rel="noreferrer">
                WhatsApp {contacts.advisoryPhone}
              </a>
            </p>
          </div>
        </section>

        <section className="section" id="journey">
          <div className="shell">
            <header className="section-head" data-reveal>
              <p className="eyebrow">
                <i />
                JOURNEY
              </p>
              <h2>Current roles, prior leadership, and education.</h2>
            </header>

            <div className="journey-block" data-reveal>
              <h3>Current Roles</h3>
              <ol className="timeline">
                {currentRoles.map((role) => (
                  <li key={role.role + role.org}>
                    <p className="timeline-period">{role.period}</p>
                    <div>
                      <h4>
                        {role.role} — {role.org}
                      </h4>
                      <p className="timeline-detail">{role.detail}</p>
                      <ul>
                        {role.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="journey-block" data-reveal>
              <h3>Prior Leadership</h3>
              <ol className="timeline">
                {priorRoles.map((role) => (
                  <li key={role.role + role.org + role.period}>
                    <p className="timeline-period">{role.period}</p>
                    <div>
                      <h4>
                        {role.role} — {role.org}
                      </h4>
                      <p className="timeline-detail">{role.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="journey-block" data-reveal>
              <h3>Education</h3>
              <ul className="education-list">
                {education.map((item) => (
                  <li key={item.credential}>
                    <strong>{item.credential}</strong>
                    <span>{item.school}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a className="btn btn-fill" href={resumeHref} download={resumeName}>
              Download PDF Resume
              <ArrowIcon />
            </a>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-glow" aria-hidden="true" />
          <div className="shell">
            <header className="section-head" data-reveal>
              <p className="eyebrow">
                <i />
                CONTACT
              </p>
              <h2>Let&apos;s build what&apos;s next.</h2>
            </header>
            <div className="contact-grid" data-reveal>
              <article data-light>
                <p className="eyebrow">
                  <i />
                  GROUP CHRO OFFICE
                </p>
                <h3>AtomSource Industries</h3>
                <a href={`mailto:${contacts.chroEmail}`}>{contacts.chroEmail}</a>
                <a href={contacts.chroPhoneHref}>{contacts.chroPhone}</a>
              </article>
              <article data-light>
                <p className="eyebrow">
                  <i />
                  PEOPLEAXIS ADVISORY
                </p>
                <h3>Independent HR advisory</h3>
                <a href={`mailto:${contacts.advisoryEmail}`}>{contacts.advisoryEmail}</a>
                <a href={contacts.advisoryPhoneHref}>{contacts.advisoryPhone}</a>
                <a href={contacts.whatsapp} target="_blank" rel="noreferrer">
                  Direct WhatsApp
                </a>
              </article>
            </div>
            <p className="response-note">Typically responds within 1–2 business days.</p>
            <div className="hero-actions">
              <a className="btn btn-fill" href={`mailto:${contacts.chroEmail}`}>
                Start a Conversation
                <ArrowIcon />
              </a>
              <a className="btn btn-line" href={resumeHref} download={resumeName}>
                Download Resume
                <ArrowIcon />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell footer-nav">
          <a className="monogram" href="#home" aria-label="Yaxay Gajjar home">
            YG
          </a>
          <p>Group CHRO · AtomSource Industries</p>
          <nav aria-label="Footer">
            <a href="#impact">Impact</a>
            <a href="#signature-work">Work</a>
            <a href="#advisory">Advisory</a>
            <a href="#journey">Journey</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="footer-social">
            <a href={contacts.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={contacts.peopleAxisLinkedin} target="_blank" rel="noreferrer">
              PeopleAxis LinkedIn
            </a>
          </div>
        </div>
        <div className="shell footer-base">© 2026 Yaxay Gajjar · Surat, Gujarat, India</div>
      </footer>

      {selectedCase ? <CaseModal item={selectedCase} onClose={() => setOpenCase(null)} /> : null}
    </div>
  )
}
