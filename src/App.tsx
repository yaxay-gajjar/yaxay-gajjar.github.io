import { useEffect, useMemo, useRef, useState } from 'react'
import {
  advisory,
  boardroomMandates,
  capabilities,
  cases,
  contacts,
  heroStats,
  metrics,
  navLinks,
  organisations,
  overview,
  perspectives,
  profile,
  resumeHref,
  resumeName,
  sectionIds,
  sectionLabels,
  whatsappHref,
  type CaseStudy,
} from './data'
import { QuickInquiry } from './inquiry'
import { JourneySection } from './journey'
import { WorkShowcase } from './visuals'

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

    const draw = () => {
      context.clearRect(0, 0, width, height)
      const glow = context.createRadialGradient(width * 0.78, height * 0.38, 20, width * 0.78, height * 0.38, width * 0.46)
      glow.addColorStop(0, 'rgba(255,152,0,0.14)')
      glow.addColorStop(1, 'rgba(0,0,0,0)')
      context.fillStyle = glow
      context.fillRect(0, 0, width, height)

      particles.forEach((particle, index) => {
        if (!reduced) particle.y = (particle.y + particle.s) % 1
        const x = 0.42 * width + particle.x * width * 0.58
        context.fillStyle = index % 4 === 0 ? 'rgba(255,179,77,0.42)' : 'rgba(255,220,180,0.28)'
        context.beginPath()
        context.arc(x, particle.y * height, particle.r, 0, Math.PI * 2)
        context.fill()
      })

      if (!reduced) frame = requestAnimationFrame(draw)
    }

    resize()
    draw()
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
  onPrev,
  onNext,
}: {
  item: CaseStudy
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') onPrev()
      if (event.key === 'ArrowRight') onNext()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose, onNext, onPrev])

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
        <img className="case-modal-visual" src={item.visual} alt="" width={1120} height={840} />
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
        <a
          className="stack-discuss"
          href={whatsappHref(
            `Hello Yaxay, I reviewed "${item.title}" on your portfolio and would like to discuss setting up something similar.`,
          )}
          target="_blank"
          rel="noreferrer"
        >
          Setting up something similar? Let&apos;s discuss →
        </a>
        <div className="case-modal-nav">
          <button type="button" className="btn btn-line" onClick={onPrev}>
            Previous
          </button>
          <button type="button" className="btn btn-fill" onClick={onNext}>
            Next
            <ArrowIcon />
          </button>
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
  const selectedIndex = useMemo(() => cases.findIndex((item) => item.id === openCase), [openCase])
  const selectedCase = selectedIndex >= 0 ? cases[selectedIndex] : null
  const openAdjacentCase = (step: number) => {
    if (selectedIndex < 0) return
    const next = (selectedIndex + step + cases.length) % cases.length
    setOpenCase(cases[next]?.id ?? null)
  }

  useEffect(() => {
    const updateActiveSection = () => {
      const marker = window.innerHeight * 0.38
      let current: (typeof sectionIds)[number] = sectionIds[0]
      for (const id of sectionIds) {
        const node = document.getElementById(id)
        if (!node) continue
        if (node.getBoundingClientRect().top <= marker) current = id
      }
      setActiveSection(current)
    }
    updateActiveSection()
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection)
    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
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
    const stack = document.querySelector<HTMLElement>('.work-stack')
    if (!stack) return
    const cards = [...stack.querySelectorAll<HTMLElement>('.stack-card')]
    const stacked = window.matchMedia(
      'screen and (min-width: 901px) and (min-height: 660px) and (prefers-reduced-motion: no-preference)',
    )
    let frame = 0

    const update = () => {
      frame = 0
      if (!stacked.matches) {
        cards.forEach((card) => {
          card.removeAttribute('data-stack-covered')
          const panel = card.querySelector<HTMLElement>('.stack-panel')
          panel?.style.removeProperty('--stack-scale')
          panel?.style.removeProperty('--stack-dim')
        })
        return
      }
      const tops = cards.map((card) => card.getBoundingClientRect().top)
      cards.forEach((card, index) => {
        const panel = card.querySelector<HTMLElement>('.stack-panel')
        if (!panel) return
        const nextTop = tops[index + 1]
        const covered =
          index < cards.length - 1 && nextTop !== undefined && nextTop <= tops[index] + 72
        card.toggleAttribute('data-stack-covered', covered)
        if (!covered || nextTop === undefined) {
          panel.style.setProperty('--stack-scale', '1')
          panel.style.setProperty('--stack-dim', '1')
          return
        }
        const height = Math.max(panel.offsetHeight, 1)
        const progress = Math.min(1, Math.max(0, (tops[index] + 72 - nextTop) / height + 0.18))
        panel.style.setProperty('--stack-scale', `${(1 - progress * 0.055).toFixed(3)}`)
        panel.style.setProperty('--stack-dim', `${(1 - progress * 0.16).toFixed(3)}`)
      })
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    stacked.addEventListener('change', schedule)
    update()
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      stacked.removeEventListener('change', schedule)
      cancelAnimationFrame(frame)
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
        <a className="rail-connect" href="#contact">
          Connect
        </a>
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
              <a href={`mailto:${contacts.advisoryEmail}`}>{contacts.advisoryEmail}</a>
              <a href={contacts.whatsapp} target="_blank" rel="noreferrer">
                WhatsApp {contacts.advisoryPhone}
              </a>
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
          <div className="hero-nebula" aria-hidden="true" />
          <div className="shell hero-grid">
            <div className="hero-copy">
              <p className="wordmark" aria-hidden="true">
                <span className="wordmark-depth">
                  YAXAY GAJJAR <em>@YG</em>
                </span>
                <span className="wordmark-face">
                  YAXAY GAJJAR <em>@YG</em>
                </span>
              </p>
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
              <p className="hero-connect">
                <a href={contacts.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
                <span aria-hidden="true">·</span>
                <a href={contacts.whatsapp} target="_blank" rel="noreferrer">
                  WhatsApp
                </a>
                <span aria-hidden="true">·</span>
                <a href={`mailto:${contacts.advisoryEmail}`}>Email</a>
              </p>
            </div>
            <div className="portrait-stage" ref={portraitRef}>
              <div className="portrait-backlight" aria-hidden="true" />
              <img
                className="portrait-rim"
                src="/yaxay-gajjar-cutout.png"
                alt=""
                width={800}
                height={800}
                aria-hidden="true"
              />
              <img
                className="portrait-cutout"
                src="/yaxay-gajjar-cutout.png"
                alt="Portrait of Yaxay Gajjar"
                width={800}
                height={800}
              />
              <img
                className="hero-signature"
                src="/yaxay-signature.png"
                alt="Signature of Yaxay B. Gajjar"
                width={484}
                height={184}
              />
            </div>
          </div>
          <a className="scroll-cue" href="#impact">
            scroll
          </a>
        </section>

        <section className="section" id="overview">
          <div className="shell">
            <header className="section-head split-head" data-reveal>
              <div>
                <p className="eyebrow">
                  <i />
                  {overview.eyebrow}
                </p>
                <h2>{overview.heading}</h2>
              </div>
              <p>{overview.body}</p>
            </header>
            <ul className="overview-facts" data-reveal>
              {overview.facts.map((fact) => (
                <li key={fact.label} data-light>
                  <span>{fact.label}</span>
                  <strong>{fact.value}</strong>
                </li>
              ))}
            </ul>
          </div>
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

        <section className="section" id="capabilities">
          <div className="shell">
            <header className="section-head" data-reveal>
              <p className="eyebrow">
                <i />
                CHRO PILLARS
              </p>
              <h2>The operating work behind a multi-entity HR function.</h2>
            </header>
            <div className="capability-grid">
              {capabilities.map((item) => (
                <article key={item.number} data-reveal data-light>
                  <span>{item.number}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="mandate">
          <div className="shell">
            <header className="section-head" data-reveal>
              <p className="eyebrow">
                <i />
                BOARDROOM MANDATE
              </p>
              <h2>The work Yaxay leads with CEOs and promoters.</h2>
            </header>
            <div className="mandate-grid">
              {boardroomMandates.map((item) => (
                <article key={item.number} data-reveal data-light>
                  <span>{item.number}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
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
              <h2>Eight HR systems built for groups that have to run every month.</h2>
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
                      <a
                        className="stack-discuss"
                        href={whatsappHref(
                          `Hello Yaxay, I reviewed "${item.title}" on your portfolio and would like to discuss setting up something similar.`,
                        )}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Setting up something similar? Let&apos;s discuss →
                      </a>
                    </div>
                    <div className="stack-art">
                      <WorkShowcase item={item} onOpen={() => setOpenCase(item.id)} />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="advisory">
          <div className="shell">
            <header className="section-head split-head advisory-head" data-reveal>
              <div>
                <p className="eyebrow">
                  <i />
                  {advisory.eyebrow}
                </p>
                <h2>{advisory.heading}</h2>
              </div>
              <div className="advisory-intro">
                <img
                  className="peopleaxis-logo"
                  src="/peopleaxis-logo.jpg"
                  alt="PeopleAxis Advisory"
                  width={200}
                  height={200}
                />
                <p>{advisory.intro}</p>
              </div>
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
            <div className="executive-contact-bar" data-reveal>
              <div>
                <p className="eyebrow">
                  <i />
                  EXECUTIVE CONTACT
                </p>
                <h3>PeopleAxis Advisory</h3>
              </div>
              <a href={contacts.whatsapp} target="_blank" rel="noreferrer">
                WhatsApp {contacts.advisoryPhone}
              </a>
              <a href={`mailto:${contacts.advisoryEmail}`}>{contacts.advisoryEmail}</a>
              <a href={contacts.peopleAxisLinkedin} target="_blank" rel="noreferrer">
                PeopleAxis LinkedIn
              </a>
            </div>
            <QuickInquiry />
          </div>
        </section>

        <section className="section" id="perspectives">
          <div className="shell">
            <header className="section-head split-head" data-reveal>
              <div>
                <p className="eyebrow">
                  <i />
                  EXECUTIVE PERSPECTIVES
                </p>
                <h2>Notes from the operating side of HR.</h2>
              </div>
              <p>
                Grounded views from group HR work in Gujarat and Maharashtra.{' '}
                <a href={contacts.linkedin} target="_blank" rel="noreferrer">
                  Follow on LinkedIn
                </a>
                , where Yaxay writes for a {contacts.linkedinCommunity} community.
              </p>
            </header>
            <div className="perspective-grid">
              {perspectives.map((item) => (
                <article key={item.title} data-reveal data-light>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <a href={contacts.linkedin} target="_blank" rel="noreferrer">
                    Read on LinkedIn
                    <ArrowIcon />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <JourneySection />

        <section className="contact-section" id="contact">
          <div className="contact-glow" aria-hidden="true" />
          <div className="shell">
            <header className="section-head" data-reveal>
              <p className="eyebrow">
                <i />
                CONTACT
              </p>
              <h2>Two tracks: board conversation, and company advisory.</h2>
            </header>
            <div className="contact-grid" data-reveal>
              <article data-light>
                <p className="eyebrow">
                  <i />
                  EXECUTIVE, BOARD & SPEAKING
                </p>
                <h3>Yaxay Gajjar</h3>
                <a href={contacts.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn profile
                </a>
                <a href={`mailto:${contacts.advisoryEmail}`}>{contacts.advisoryEmail}</a>
                <p>Surat, Gujarat, India</p>
              </article>
              <article data-light>
                <p className="eyebrow">
                  <i />
                  PEOPLEAXIS ADVISORY
                </p>
                <h3>Companies & SMEs</h3>
                <a href={`mailto:${contacts.advisoryEmail}`}>{contacts.advisoryEmail}</a>
                <a href={contacts.whatsapp} target="_blank" rel="noreferrer">
                  WhatsApp {contacts.advisoryPhone}
                </a>
                <a href={contacts.peopleAxisLinkedin} target="_blank" rel="noreferrer">
                  PeopleAxis LinkedIn
                </a>
                <p>Gujarat & Maharashtra</p>
              </article>
            </div>
            <p className="response-note">Typically responds within 1–2 business days.</p>
            <div className="hero-actions">
              <a className="btn btn-fill" href={`mailto:${contacts.advisoryEmail}`}>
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
        <div className="shell footer-tracks">
          <p>
            <strong>Executive, Board & Speaking</strong>
            <a href={contacts.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={`mailto:${contacts.advisoryEmail}`}>{contacts.advisoryEmail}</a>
            <span>Surat, Gujarat, India</span>
          </p>
          <p>
            <strong>PeopleAxis Advisory</strong>
            <a href={`mailto:${contacts.advisoryEmail}`}>{contacts.advisoryEmail}</a>
            <a href={contacts.whatsapp} target="_blank" rel="noreferrer">
              WhatsApp {contacts.advisoryPhone}
            </a>
            <a href={contacts.peopleAxisLinkedin} target="_blank" rel="noreferrer">
              PeopleAxis LinkedIn
            </a>
            <span>Gujarat & Maharashtra</span>
          </p>
        </div>
        <div className="shell footer-nav">
          <a className="monogram" href="#home" aria-label="Yaxay Gajjar home">
            YG
          </a>
          <p>Group CHRO · AtomSource Industries</p>
          <nav aria-label="Footer">
            <a href="#overview">Overview</a>
            <a href="#impact">Impact</a>
            <a href="#capabilities">Pillars</a>
            <a href="#mandate">Mandate</a>
            <a href="#signature-work">Work</a>
            <a href="#advisory">Advisory</a>
            <a href="#perspectives">Perspectives</a>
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

      {selectedCase ? (
        <CaseModal
          item={selectedCase}
          onClose={() => setOpenCase(null)}
          onPrev={() => openAdjacentCase(-1)}
          onNext={() => openAdjacentCase(1)}
        />
      ) : null}
    </div>
  )
}
