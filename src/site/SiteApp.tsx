import { useState } from 'react'
import { HashLink } from '../components/HashLink'
import { useAppState } from '../context/AppProviders'
import {
  about,
  advisory,
  career,
  education,
  identity,
  portraitSrc,
  proofPoints,
  systems,
} from '../data/content'

const nav = [
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: '/resume', label: 'Resume' },
  { href: '/contact', label: 'Contact' },
]

function Header({ page }: { page: string }) {
  const { theme, toggleTheme } = useAppState()
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header no-print">
      <div className="site-wrap site-header-row">
        <HashLink to="/" className="site-brand" onClick={() => setOpen(false)}>
          Yaxay Gajjar
        </HashLink>
        <nav className="site-nav" aria-label="Primary">
          {nav.map((item) => (
            <HashLink
              key={item.href}
              to={item.href}
              className={page === item.href.slice(1) || (page === 'case' && item.href === '/work') ? 'is-active' : ''}
            >
              {item.label}
            </HashLink>
          ))}
        </nav>
        <div className="site-header-actions">
          <button type="button" className="site-text-btn" onClick={toggleTheme}>
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
          <HashLink to="/contact" className="site-btn">
            Contact
          </HashLink>
          <button
            type="button"
            className="site-menu-btn"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>
      {open ? (
        <nav className="site-mobile-nav" aria-label="Mobile">
          {nav.map((item) => (
            <HashLink key={item.href} to={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </HashLink>
          ))}
        </nav>
      ) : null}
    </header>
  )
}

function Footer() {
  return (
    <footer className="site-footer no-print">
      <div className="site-wrap site-footer-row">
        <p>Yaxay Gajjar · Group CHRO, AtomSource Industries</p>
        <p>{identity.location}</p>
      </div>
    </footer>
  )
}

function HomePage() {
  return (
    <>
      <section className="site-wrap site-hero">
        <div>
          <p className="site-kicker">Group CHRO · PeopleAxis Advisory</p>
          <h1>Yaxay Gajjar</h1>
          <p className="site-role">Human resources leader for multi-company groups and growing organisations.</p>
          <p className="site-lede">
            I design the HR systems a business can run every day: joining, payroll, hiring, and statutory
            compliance. Current role: Group CHRO at AtomSource Industries, Surat.
          </p>
          <div className="site-actions">
            <HashLink to="/work" className="site-btn">
              View work
            </HashLink>
            <HashLink to="/contact" className="site-btn site-btn-ghost">
              Get in touch
            </HashLink>
          </div>
        </div>
        <figure className="site-portrait">
          <img src={portraitSrc} alt="Yaxay Gajjar" />
          <figcaption>
            <span>AtomSource Industries</span>
            <span>{identity.location}</span>
          </figcaption>
        </figure>
      </section>

      <section className="site-wrap site-facts" aria-label="Career facts">
        {proofPoints.map((item) => (
          <article key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
            <p>{item.note}</p>
          </article>
        ))}
      </section>

      <section className="site-wrap site-section">
        <div className="site-section-head">
          <h2>Selected work</h2>
          <HashLink to="/work">See all work</HashLink>
        </div>
        <div className="site-card-grid">
          {systems.map((system) => (
            <HashLink key={system.id} to={`/work/${system.id}`} className="site-card">
              <p className="site-kicker">{system.org}</p>
              <h3>{system.title}</h3>
              <p>{system.problem}</p>
              <span>Read the case</span>
            </HashLink>
          ))}
        </div>
      </section>

      <section className="site-wrap site-section site-split">
        <div>
          <p className="site-kicker">About</p>
          <h2>Clear records. Steady people operations.</h2>
          <p>{about.summary}</p>
          <HashLink to="/about" className="site-inline-link">
            More about Yaxay
          </HashLink>
        </div>
        <div>
          <p className="site-kicker">Advisory</p>
          <h2>PeopleAxis Advisory</h2>
          <p>{advisory.overview}</p>
          <HashLink to="/contact" className="site-inline-link">
            Start a conversation
          </HashLink>
        </div>
      </section>
    </>
  )
}

function WorkPage() {
  return (
    <section className="site-wrap site-page">
      <p className="site-kicker">Work</p>
      <h1>HR systems built for daily operations</h1>
      <p className="site-lede">
        Four documented systems covering onboarding, payroll, candidate screening, and statutory policy.
      </p>
      <div className="site-stack">
        {systems.map((system) => (
          <article key={system.id} className="site-work-row">
            <div>
              <p className="site-kicker">
                {system.number} · {system.org}
              </p>
              <h2>{system.title}</h2>
              <p>{system.impact}</p>
            </div>
            <HashLink to={`/work/${system.id}`} className="site-btn site-btn-ghost">
              Open case
            </HashLink>
          </article>
        ))}
      </div>
    </section>
  )
}

function CasePage({ id }: { id: string }) {
  const system = systems.find((item) => item.id === id)

  if (!system) {
    return (
      <section className="site-wrap site-page">
        <h1>Case not found</h1>
        <HashLink to="/work">Back to work</HashLink>
      </section>
    )
  }

  return (
    <article className="site-wrap site-page">
      <HashLink to="/work" className="site-back">
        Back to work
      </HashLink>
      <p className="site-kicker">{system.org}</p>
      <h1>{system.title}</h1>
      <p className="site-lede">{system.impact}</p>
      <div className="site-case-grid">
        <section>
          <h2>The problem</h2>
          <p>{system.problem}</p>
        </section>
        <section>
          <h2>What was built</h2>
          <p>{system.architecture}</p>
        </section>
        <section>
          <h2>The result</h2>
          <p>{system.impact}</p>
        </section>
      </div>
      <ol className="site-steps">
        {system.stages.map((stage) => (
          <li key={stage.id}>
            <span>{stage.step}</span>
            <div>
              <h3>{stage.title}</h3>
              <p>{stage.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </article>
  )
}

function AboutPage() {
  return (
    <section className="site-wrap site-page">
      <p className="site-kicker">About</p>
      <h1>Fourteen years of HR leadership</h1>
      <p className="site-lede">{about.summary}</p>
      <p>{about.specialism}</p>
      <ul className="site-plain-list">
        {about.highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <h2>Experience</h2>
      <div className="site-timeline">
        {career.map((item) => (
          <article key={`${item.org}-${item.period}`}>
            <p className="site-kicker">{item.period}</p>
            <h3>
              {item.role}
              <span>{item.org}</span>
            </h3>
            <p className="site-muted">{item.location}</p>
            <ul>
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <h2>Education</h2>
      <div className="site-edu">
        {education.map((item) => (
          <article key={item.school}>
            <h3>{item.school}</h3>
            <p>{item.credential}</p>
            <p className="site-muted">{item.period}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function ResumePage() {
  return (
    <section className="site-wrap site-page">
      <div className="site-section-head">
        <div>
          <p className="site-kicker">Resume</p>
          <h1>{identity.legalName}</h1>
        </div>
        <button type="button" className="site-btn" onClick={() => window.print()}>
          Print resume
        </button>
      </div>
      <p className="site-lede">
        Group CHRO, AtomSource Industries · Founder, PeopleAxis Advisory · {identity.location}
      </p>
      <p>
        {identity.emails.chro} · {identity.phones[0].display}
      </p>
      <h2>Summary</h2>
      <p>{about.summary}</p>
      <h2>Experience</h2>
      {career.map((item) => (
        <article key={`${item.org}-${item.period}`} className="site-resume-role">
          <h3>
            {item.role}, {item.org}
          </h3>
          <p className="site-muted">
            {item.period} · {item.location}
          </p>
          <ul>
            {item.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </article>
      ))}
      <h2>Education</h2>
      {education.map((item) => (
        <p key={item.school}>
          <strong>{item.school}</strong> — {item.credential} ({item.period})
        </p>
      ))}
    </section>
  )
}

function ContactPage() {
  return (
    <section className="site-wrap site-page">
      <p className="site-kicker">Contact</p>
      <h1>Write directly</h1>
      <p className="site-lede">Use the CHRO office for AtomSource matters, or PeopleAxis Advisory for consulting.</p>
      <div className="site-contact-grid">
        <article>
          <h2>CHRO office</h2>
          <p>AtomSource Industries</p>
          <a href={`mailto:${identity.emails.chro}`}>{identity.emails.chro}</a>
          <a href={`tel:${identity.phones[0].tel}`}>{identity.phones[0].display}</a>
        </article>
        <article>
          <h2>PeopleAxis Advisory</h2>
          <p>HR and workforce advisory</p>
          <a href={`mailto:${identity.emails.advisory}`}>{identity.emails.advisory}</a>
          <a href={`tel:${identity.phones[1].tel}`}>{identity.phones[1].display}</a>
        </article>
      </div>
      <p className="site-contact-links">
        <a href={identity.linkedin} target="_blank" rel="noreferrer">
          LinkedIn profile
        </a>
        <a href={identity.peopleAxisLinkedin} target="_blank" rel="noreferrer">
          PeopleAxis on LinkedIn
        </a>
      </p>
    </section>
  )
}

export function SiteApp({ page, id }: { page: string; id?: string }) {
  const view =
    page === 'work' ? (
      <WorkPage />
    ) : page === 'case' && id ? (
      <CasePage id={id} />
    ) : page === 'about' ? (
      <AboutPage />
    ) : page === 'resume' ? (
      <ResumePage />
    ) : page === 'contact' ? (
      <ContactPage />
    ) : (
      <HomePage />
    )

  return (
    <div className="site-shell">
      <Header page={page} />
      <main id="main">{view}</main>
      <Footer />
    </div>
  )
}
