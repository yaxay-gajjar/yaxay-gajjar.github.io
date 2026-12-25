import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { HashLink } from './components/HashLink'
import {
  about,
  advisory,
  career,
  cases,
  education,
  hiringNote,
  identity,
  journeyMarks,
  leadership,
  nav,
  organisations,
  portraitSrc,
  principles,
  resumeName,
  resumePdf,
  stats,
  type CaseStudy,
} from './data'
import { useHashRoute } from './hooks/useHashRoute'

const titles: Record<string, string> = {
  home: 'Yaxay Gajjar — Group CHRO',
  about: 'About — Yaxay Gajjar',
  portfolio: 'Portfolio — Yaxay Gajjar',
  journey: 'Journey — Yaxay Gajjar',
  contact: 'Contact — Yaxay Gajjar',
}

function Arrow() {
  return (
    <span className="btn-arrow" aria-hidden="true">
      ↗
    </span>
  )
}

function Kicker({ children }: { children: string }) {
  return <p className="kicker">{children}</p>
}

function SystemVisual({ item, full = false }: { item: CaseStudy; full?: boolean }) {
  return (
    <div className={`system-visual visual-${item.id}${full ? ' visual-full' : ''}`} aria-hidden="true">
      <div className="visual-chrome">
        <span />
        <span />
        <span />
        <em>{item.org}</em>
      </div>
      <div className="visual-body">
        {item.stages.map((stage) => (
          <div key={stage.step} className="visual-row">
            <b>{stage.step}</b>
            <div>
              <strong>{stage.title}</strong>
              <small>{stage.detail}</small>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function CaseCard({ item }: { item: CaseStudy }) {
  return (
    <article className="case-card">
      <div className="case-copy">
        <p className="case-index">
          <i /> Project {item.number}
        </p>
        <p className="case-kicker">{item.kicker}</p>
        <h3>{item.title}</h3>
        <p>{item.summary}</p>
        <p className="case-meta">
          {item.role} <span>/</span> {item.year}
        </p>
        <HashLink to={`/portfolio/${item.id}`} className="btn btn-solid">
          View case study <Arrow />
        </HashLink>
      </div>
      <SystemVisual item={item} />
    </article>
  )
}

function Rails({ page, onMenu }: { page: string; onMenu: () => void }) {
  const current = nav.find((item) => {
    if (page === 'home') return item.href === '/'
    if (page === 'case') return item.href === '/portfolio'
    return item.href === `/${page}`
  })

  return (
    <>
      <div className="rail rail-left">
        <HashLink to="/" className="rail-mark" aria-label="Yaxay Gajjar home">
          {identity.mark}
        </HashLink>
        <button type="button" className="rail-menu" onClick={onMenu}>
          Menu
          <span />
        </button>
        <p className="rail-page">{current?.label ?? 'Home'}</p>
      </div>
      <div className="rail rail-right">
        <a className="rail-resume" href={resumePdf} download={resumeName}>
          Resume
        </a>
      </div>
      <div className="mobile-bar">
        <HashLink to="/" className="rail-mark">
          {identity.mark}
        </HashLink>
        <button type="button" className="rail-menu" onClick={onMenu}>
          Menu
          <span />
        </button>
        <a className="rail-resume" href={resumePdf} download={resumeName}>
          Resume
        </a>
      </div>
    </>
  )
}

function MenuOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    return () => document.body.classList.remove('menu-open')
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="menu-overlay" role="dialog" aria-modal="true" aria-label="Site navigation">
      <button type="button" className="menu-close" onClick={onClose}>
        Close
      </button>
      <p className="kicker">Navigation</p>
      <nav>
        {nav.map((item) => (
          <HashLink key={item.href} to={item.href} onClick={onClose}>
            <span>{item.number}</span>
            {item.label}
          </HashLink>
        ))}
      </nav>
      <div className="menu-foot">
        <p>{identity.name}</p>
        <p>{identity.title}</p>
        <a href={identity.linkedin} target="_blank" rel="noreferrer">
          LinkedIn ↗
        </a>
      </div>
    </div>
  )
}

function Footer({ hideCta = false }: { hideCta?: boolean }) {
  return (
    <footer className="site-footer">
      {hideCta ? null : (
        <section className="cta-band">
          <div className="wrap">
            <Kicker>Next chapter</Kicker>
            <h2>
              Let’s write
              <span>what’s next</span>
            </h2>
            <p>Group HR for AtomSource Industries, and advisory work through PeopleAxis.</p>
            <HashLink to="/contact" className="btn btn-solid">
              Start a conversation <Arrow />
            </HashLink>
          </div>
        </section>
      )}
      <div className="wrap footer-row">
        <div>
          <strong>{identity.name}</strong>
          <p>
            {identity.title} · AtomSource Industries
            <br />
            Founder, PeopleAxis Advisory
          </p>
        </div>
        <nav aria-label="Footer">
          {nav.map((item) => (
            <HashLink key={item.href} to={item.href}>
              {item.label}
            </HashLink>
          ))}
        </nav>
        <a className="btn btn-ghost" href={identity.linkedin} target="_blank" rel="noreferrer">
          LinkedIn <Arrow />
        </a>
      </div>
      <div className="wrap footer-base">
        <p>© 2026 Yaxay Gajjar</p>
        <p>Surat, India</p>
      </div>
    </footer>
  )
}

function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-stars" />
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="hero-name">{identity.name}</p>
            <Kicker>Group CHRO</Kicker>
            <h1>
              Five verticals.
              <br />
              Clear records.
              <br />
              <span>Built to run.</span>
            </h1>
            <p className="lede">
              I lead group HR at AtomSource Industries and advise manufacturing units through PeopleAxis
              Advisory. The work is joining, payroll, hiring, and statutory files a multi-unit business can
              run every month.
            </p>
            <div className="hero-pills">
              <div>
                <strong>14+ years</strong>
                <span>in HR leadership</span>
              </div>
              <div>
                <strong>Five verticals</strong>
                <span>ASI · ASM · ASB · ASAM · ASCE</span>
              </div>
              <div>
                <strong>Surat</strong>
                <span>Gujarat & Maharashtra</span>
              </div>
            </div>
            <div className="hero-actions">
              <HashLink to="/portfolio" className="btn btn-solid">
                Explore the work <Arrow />
              </HashLink>
              <HashLink to="/contact" className="btn btn-ghost">
                Get in touch <Arrow />
              </HashLink>
            </div>
          </div>
          <figure className="hero-portrait">
            <div className="portrait-glow" />
            <img src={portraitSrc} alt="Yaxay Gajjar, Group CHRO" />
          </figure>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>From one plant to a five-vertical group</h2>
          <p className="section-lead">
            HR leadership across manufacturing, retail, and technology, with current work at AtomSource
            Industries and PeopleAxis Advisory.
          </p>
          <div className="stat-row">
            {stats.map((item) => (
              <article key={item.label}>
                <strong>
                  {item.value}
                  {item.suffix ? <span>{item.suffix}</span> : null}
                </strong>
                <h3>{item.label}</h3>
                <p>{item.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="wrap">
          <Kicker>Organisations served</Kicker>
          <div className="org-row">
            {organisations.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Kicker>Selected work</Kicker>
          <h2>The decisions behind the work.</h2>
          <p className="section-lead">
            Four HR systems covering onboarding, payroll, candidate screening, and statutory policy. Each
            case records the scope, what was built, and the operating outcome.
          </p>
          <div className="case-stack">
            {cases.map((item) => (
              <CaseCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Kicker>HR leadership</Kicker>
          <h2>
            Direction for the group.
            <br />
            Strength in the record.
          </h2>
          <p className="section-lead">
            Set the people standard. Stay close to the monthly close. Help a plant produce the file when it
            is asked for.
          </p>
          <div className="lead-grid">
            {leadership.map((item) => (
              <article key={item.number}>
                <p className="case-kicker">
                  {item.number} / {item.label}
                </p>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <HashLink to={item.href}>{item.link} ↗</HashLink>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="hero-stars" />
        <div className="wrap page-hero-grid">
          <div>
            <Kicker>About</Kicker>
            <h1>
              14 years of
              <span> building people systems</span> for plants and groups
            </h1>
            <p className="lede">{about.summary}</p>
            <HashLink to="/journey" className="btn btn-solid">
              Explore the journey <Arrow />
            </HashLink>
          </div>
          <ol className="orbit">
            {journeyMarks.map((item) => (
              <li key={item.year}>
                <strong>{item.year}</strong>
                <span>{item.label}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap narrow">
          <Kicker>01 / My story</Kicker>
          <h2>Clear records for complex groups.</h2>
          <p>{about.summary}</p>
          <p>{about.specialism}</p>
          <ul className="plain-list">
            {about.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="stat-row">
            {stats.map((item) => (
              <article key={item.label}>
                <strong>
                  {item.value}
                  {item.suffix ? <span>{item.suffix}</span> : null}
                </strong>
                <h3>{item.label}</h3>
                <p>{item.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Kicker>02 / Principles</Kicker>
          <h2>Decisions before new process.</h2>
          <div className="lead-grid two">
            {principles.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="advisory">
        <div className="wrap">
          <Kicker>PeopleAxis Advisory</Kicker>
          <h2>Independent HR advisory, founded in August 2019.</h2>
          <p className="section-lead">{advisory.overview}</p>
          <div className="lead-grid">
            {advisory.engagements.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
          <div className="split-lists">
            <div>
              <h3>Core services</h3>
              <ul className="plain-list">
                {advisory.services.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Who it serves</h3>
              <ul className="plain-list">
                {advisory.serves.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Kicker>Education</Kicker>
          <div className="edu-grid">
            {education.map((item) => (
              <article key={item.school}>
                <h3>{item.credential}</h3>
                <p>{item.school}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

function PortfolioPage() {
  return (
    <>
      <section className="page-hero compact">
        <div className="hero-stars" />
        <div className="wrap page-hero-grid">
          <div>
            <Kicker>Portfolio</Kicker>
            <h1>
              HR systems
              <span> built for daily operations</span>
            </h1>
            <p className="lede">
              Four pieces of work covering onboarding, payroll, candidate screening, and statutory policy.
            </p>
          </div>
          <ol className="orbit">
            {cases.map((item) => (
              <li key={item.id}>
                <strong>{item.number}</strong>
                <HashLink to={`/portfolio/${item.id}`}>{item.title}</HashLink>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="case-stack">
            {cases.map((item) => (
              <CaseCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

function CasePage({ id }: { id: string }) {
  const item = cases.find((entry) => entry.id === id)

  useEffect(() => {
    if (!item) {
      window.history.replaceState(null, '', '#/portfolio')
      window.dispatchEvent(new HashChangeEvent('hashchange'))
    }
  }, [item])

  if (!item) return null

  return (
    <>
      <section className="page-hero">
        <div className="hero-stars" />
        <div className="wrap case-hero">
          <div>
            <HashLink to="/portfolio" className="back-link">
              ← Back to portfolio
            </HashLink>
            <p className="case-kicker">
              {item.year} · {item.role} · {item.org}
            </p>
            <h1>{item.title}</h1>
            <p className="lede">{item.summary}</p>
            <div className="tag-row">
              {item.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>
          <SystemVisual item={item} full />
        </div>
      </section>

      <section className="section">
        <div className="wrap glance-grid">
          <article>
            <Kicker>Scope</Kicker>
            <p>{item.scope}</p>
          </article>
          <article>
            <Kicker>What was built</Kicker>
            <p>{item.built}</p>
          </article>
          <article>
            <Kicker>Outcome</Kicker>
            <p>{item.outcome}</p>
          </article>
        </div>
        {item.id === 'screening' ? <p className="wrap note">{hiringNote}</p> : null}
      </section>

      <section className="section">
        <div className="wrap">
          <Kicker>Operating stages</Kicker>
          <ol className="stage-list">
            {item.stages.map((stage) => (
              <li key={stage.step}>
                <span>{stage.step}</span>
                <div>
                  <h3>{stage.title}</h3>
                  <p>{stage.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}

function JourneyPage() {
  const currentRoles = career.filter((item) => item.period.includes('Present'))
  const earlierRoles = career.filter((item) => !item.period.includes('Present'))

  return (
    <>
      <section className="page-hero">
        <div className="hero-stars" />
        <div className="wrap page-hero-grid">
          <div>
            <Kicker>My journey</Kicker>
            <h1>
              From customer care
              <span> to group HR leadership.</span>
            </h1>
            <p className="lede">
              Fourteen years across technology, manufacturing, and advisory work. Download the résumé or read
              the chapters below.
            </p>
            <div className="hero-actions">
              <a className="btn btn-solid" href={resumePdf} download={resumeName}>
                Download PDF <Arrow />
              </a>
              <a className="btn btn-ghost" href={identity.linkedin} target="_blank" rel="noreferrer">
                View LinkedIn <Arrow />
              </a>
            </div>
          </div>
          <ol className="orbit">
            {currentRoles.map((item) => (
              <li key={item.org}>
                <strong>{item.period.replace(' – Present', '')}</strong>
                <span>
                  {item.role}, {item.org}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Kicker>Career chapters</Kicker>
          <h2>The story behind the work.</h2>
          <p className="section-lead">
            The chapters below follow the work from customer care at Tech Mahindra through plant HR, PeopleAxis
            Advisory, and group HR at AtomSource Industries.
          </p>

          <h3 className="chapter-label">Current roles</h3>
          <div className="chapter-list">
            {currentRoles.map((item, index) => (
              <article key={`${item.org}-${item.period}`}>
                <header>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <h3>{item.role}</h3>
                  <p>{item.period}</p>
                </header>
                <p className="chapter-org">
                  {item.org} · {item.location}
                </p>
                <ul>
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <h3 className="chapter-label">Earlier experience</h3>
          <div className="chapter-list">
            {earlierRoles.map((item, index) => (
              <article key={`${item.org}-${item.period}`}>
                <header>
                  <span>{String(index + 3).padStart(2, '0')}</span>
                  <h3>{item.role}</h3>
                  <p>{item.period}</p>
                </header>
                <p className="chapter-org">
                  {item.org} · {item.location}
                </p>
                <ul>
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

function ContactPage() {
  const [topic, setTopic] = useState('AtomSource group HR')
  const [status, setStatus] = useState('')

  const office = useMemo(
    () => (topic === 'PeopleAxis Advisory' ? 'advisory' : 'chro'),
    [topic],
  )

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const phone = String(data.get('phone') ?? '').trim()
    const brief = String(data.get('brief') ?? '').trim()
    if (!name || !email || !brief) {
      setStatus('Name, email, and a brief are required.')
      return
    }
    const to = office === 'advisory' ? identity.emails.advisory : identity.emails.chro
    const subject = encodeURIComponent(`${topic} — ${name}`)
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone || 'Not given'}\nTopic: ${topic}\n\n${brief}`,
    )
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`
    setStatus('Your email app should open with the brief filled in.')
  }

  return (
    <>
      <section className="page-hero compact">
        <div className="hero-stars" />
        <div className="wrap">
          <Kicker>Next chapter</Kicker>
          <h1>
            Let’s write
            <span>what’s next</span>
          </h1>
          <p className="lede">Group CHRO, AtomSource Industries · Founder, PeopleAxis Advisory</p>
          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-solid"
              onClick={() => document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Start an enquiry <Arrow />
            </button>
            <a className="btn btn-ghost" href={`mailto:${identity.emails.chro}`}>
              Email me <Arrow />
            </a>
          </div>
        </div>
      </section>

      <section className="section" id="enquiry">
        <div className="wrap contact-grid">
          <div>
            <Kicker>Two offices</Kicker>
            <h2>Write to the right desk.</h2>
            <p>
              Use the corporate office for AtomSource matters, and PeopleAxis Advisory for consulting.
              Replies are usually sent within 1–2 business days.
            </p>
            <article className="office-card">
              <h3>Group CHRO / Corporate office</h3>
              <p>AtomSource Industries</p>
              <a href={`mailto:${identity.emails.chro}`}>{identity.emails.chro}</a>
              <a href={`tel:${identity.phones[0].tel}`}>{identity.phones[0].display}</a>
            </article>
            <article className="office-card">
              <h3>PeopleAxis Advisory</h3>
              <p>Independent HR advisory</p>
              <a href={`mailto:${identity.emails.advisory}`}>{identity.emails.advisory}</a>
              <a href={`tel:${identity.phones[1].tel}`}>{identity.phones[1].display}</a>
              <a href={identity.phones[1].wa} target="_blank" rel="noreferrer">
                WhatsApp {identity.phones[1].display}
              </a>
            </article>
          </div>
          <form className="enquiry" onSubmit={onSubmit}>
            <label>
              What would you like to discuss?
              <select value={topic} onChange={(event) => setTopic(event.target.value)}>
                <option>AtomSource group HR</option>
                <option>PeopleAxis Advisory</option>
                <option>Hiring or onboarding</option>
                <option>Payroll or statutory files</option>
              </select>
            </label>
            <div className="form-row">
              <label>
                Your name (required)
                <input name="name" autoComplete="name" required />
              </label>
              <label>
                Phone number (optional)
                <input name="phone" autoComplete="tel" />
              </label>
            </div>
            <label>
              Your email (required)
              <input name="email" type="email" autoComplete="email" required />
            </label>
            <label>
              Your brief (required)
              <textarea name="brief" rows={6} required placeholder="The organisation, the people issue, and the timing." />
            </label>
            <button type="submit" className="btn btn-solid">
              Send an enquiry <Arrow />
            </button>
            {status ? <p className="form-status">{status}</p> : null}
          </form>
        </div>
      </section>
    </>
  )
}

export default function App() {
  const location = useHashRoute()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (location.page === 'case') {
      const item = cases.find((entry) => entry.id === location.id)
      document.title = item ? `${item.title} — Yaxay Gajjar` : titles.portfolio
    } else {
      document.title = titles[location.page] ?? titles.home
    }
  }, [location.page, location.id])

  useEffect(() => {
    const close = () => setMenuOpen(false)
    window.addEventListener('hashchange', close)
    return () => window.removeEventListener('hashchange', close)
  }, [])

  const view =
    location.page === 'about' ? (
      <AboutPage />
    ) : location.page === 'portfolio' ? (
      <PortfolioPage />
    ) : location.page === 'case' && location.id ? (
      <CasePage id={location.id} />
    ) : location.page === 'journey' ? (
      <JourneyPage />
    ) : location.page === 'contact' ? (
      <ContactPage />
    ) : (
      <HomePage />
    )

  return (
    <div className="shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Rails page={location.page} onMenu={() => setMenuOpen(true)} />
      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} />
      <main id="main">{view}</main>
      <Footer hideCta={location.page === 'contact'} />
    </div>
  )
}
