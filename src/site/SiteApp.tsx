import { useEffect, useState } from 'react'
import { HashLink } from '../components/HashLink'
import { useAppState } from '../context/AppProviders'
import {
  about,
  advisory,
  career,
  education,
  hiringNote,
  identity,
  portraitSrc,
  careerFacts,
  siteNav,
  systems,
} from '../data/content'

const resumePdf = `${import.meta.env.BASE_URL}Yaxay-Gajjar-CHRO-Resume.pdf`

function Header({ page }: { page: string }) {
  const { theme, toggleTheme } = useAppState()
  const [open, setOpen] = useState(false)
  const active = page === 'case' ? 'work' : page

  useEffect(() => {
    const close = () => setOpen(false)
    window.addEventListener('hashchange', close)
    return () => window.removeEventListener('hashchange', close)
  }, [])

  return (
    <header className="site-header no-print">
      <div className="site-wrap site-header-row">
        <HashLink to="/" className="site-brand" onClick={() => setOpen(false)}>
          Yaxay Gajjar
        </HashLink>
        <nav className="site-nav" aria-label="Primary">
          {siteNav.map((item) => {
            const key = item.href === '/' ? 'home' : item.href.slice(1)
            return (
              <HashLink key={item.href} to={item.href} className={active === key ? 'is-active' : ''}>
                {item.label}
              </HashLink>
            )
          })}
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
          {siteNav.map((item) => (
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
      <div className="site-wrap site-footer-grid">
        <div>
          <p className="site-footer-name">Yaxay Gajjar</p>
          <p>Group CHRO, AtomSource Industries</p>
          <p>Founder, PeopleAxis Advisory</p>
        </div>
        <nav aria-label="Footer">
          {siteNav.map((item) => (
            <HashLink key={item.href} to={item.href}>
              {item.label}
            </HashLink>
          ))}
        </nav>
        <div className="site-footer-contact">
          <a href={`mailto:${identity.emails.chro}`}>{identity.emails.chro}</a>
          <a href={`mailto:${identity.emails.advisory}`}>{identity.emails.advisory}</a>
          <a href={identity.linkedin} target="_blank" rel="noreferrer">
            Yaxay Gajjar on LinkedIn
          </a>
          <a href={identity.peopleAxisLinkedin} target="_blank" rel="noreferrer">
            PeopleAxis Advisory on LinkedIn
          </a>
        </div>
      </div>
      <div className="site-wrap site-footer-base">
        <p>© 2026 Yaxay Gajjar</p>
        <p>Surat, India</p>
      </div>
    </footer>
  )
}

function HomePage() {
  const currentRoles = career.filter((item) => item.period.includes('Present'))
  const earlierRoles = career.filter((item) => !item.period.includes('Present')).slice(0, 3)

  return (
    <>
      <section className="site-wrap site-hero">
        <div>
          <p className="site-name">Yaxay Gajjar</p>
          <p className="site-kicker">Group CHRO · AtomSource Industries (5 Verticals) · Founder, PeopleAxis Advisory</p>
          <h1>Building HR systems that scale multi-company groups.</h1>
          <p className="site-role">Surat, India · Gujarat & Maharashtra</p>
          <p className="site-lede">
            I set up the HR work a group has to run every month: joining, payroll, hiring, and statutory files.
            The same discipline sits behind PeopleAxis Advisory.
          </p>
          <div className="site-actions">
            <HashLink to="/work" className="site-btn">
              View work
            </HashLink>
            <HashLink to="/advisory" className="site-btn site-btn-ghost">
              PeopleAxis Advisory
            </HashLink>
          </div>
        </div>
        <figure className="site-portrait">
          <img src={portraitSrc} alt="Yaxay Gajjar" />
          <figcaption>
            <span>AtomSource Industries</span>
            <span>Surat, India</span>
          </figcaption>
        </figure>
      </section>

      <section className="site-wrap site-facts" aria-label="Career facts">
        {careerFacts.map((item) => (
          <article key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
            <p>{item.note}</p>
          </article>
        ))}
      </section>
      <p className="site-wrap site-note">{hiringNote}</p>

      <section className="site-wrap site-section">
        <div className="site-section-head">
          <h2>Current roles</h2>
        </div>
        <div className="site-card-grid">
          {currentRoles.map((item) => (
            <article key={item.org} className="site-card">
              <p className="site-kicker">{item.period}</p>
              <h3>{item.role}</h3>
              <p>{item.org}</p>
            </article>
          ))}
        </div>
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
              <p>{system.scope}</p>
              <span>View case study</span>
            </HashLink>
          ))}
        </div>
      </section>

      <section className="site-wrap site-section">
        <div className="site-section-head">
          <h2>Earlier roles</h2>
          <HashLink to="/about">Full career record</HashLink>
        </div>
        <div className="site-stack">
          {earlierRoles.map((item) => (
            <article key={`${item.org}-${item.period}`} className="site-work-row">
              <div>
                <p className="site-kicker">{item.period}</p>
                <h3>{item.role}</h3>
                <p>{item.org}</p>
              </div>
            </article>
          ))}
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
        Four pieces of work covering onboarding, payroll, candidate screening, and statutory policy.
      </p>
      <p>{hiringNote}</p>
      <div className="site-stack">
        {systems.map((system) => (
          <article key={system.id} className="site-work-row">
            <div>
              <p className="site-kicker">
                {system.number} · {system.org}
              </p>
              <h2>{system.title}</h2>
              <p>{system.scope}</p>
            </div>
            <HashLink to={`/work/${system.id}`} className="site-btn site-btn-ghost">
              View case study
            </HashLink>
          </article>
        ))}
      </div>
    </section>
  )
}

function CasePage({ id }: { id: string }) {
  const system = systems.find((item) => item.id === id)

  useEffect(() => {
    if (!system) window.history.replaceState(null, '', '#/')
    if (!system) window.dispatchEvent(new HashChangeEvent('hashchange'))
  }, [system])

  if (!system) return null

  return (
    <article className="site-wrap site-page">
      <HashLink to="/work" className="site-back">
        Back to work
      </HashLink>
      <p className="site-kicker">{system.org}</p>
      <h1>{system.title}</h1>
      {system.tags.length ? (
        <p className="site-tags">{system.tags.join(' · ')}</p>
      ) : null}
      <div className="site-case-grid">
        <section>
          <h2>Scope</h2>
          <p>{system.scope}</p>
        </section>
        <section>
          <h2>What Was Built</h2>
          <p>{system.built}</p>
        </section>
        <section>
          <h2>Outcome</h2>
          <p>{system.outcome}</p>
        </section>
      </div>
      {system.id === 'screening' ? <p className="site-note-inline">{hiringNote}</p> : null}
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

function AdvisoryPage() {
  return (
    <section className="site-wrap site-page">
      <p className="site-kicker">PeopleAxis Advisory</p>
      <h1>Independent HR advisory, founded in August 2019</h1>
      <p className="site-lede">
        PeopleAxis Advisory is Yaxay Gajjar’s independent practice. It works with manufacturing units,
        multi-entity groups, and growing SMEs in Gujarat and Maharashtra.
      </p>

      <h2>Core services</h2>
      <ul className="site-plain-list">
        {advisory.services.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <h2>Who it serves</h2>
      <ul className="site-plain-list">
        {advisory.serves.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <h2>Engagement models</h2>
      <div className="site-card-grid">
        {advisory.engagements.map((item) => (
          <article key={item.title} className="site-card">
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>

      <h2>Organisations Served</h2>
      <ul className="site-plain-list">
        {advisory.organisationsServed.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <div className="site-actions">
        <a className="site-btn" href={`mailto:${identity.emails.advisory}`}>
          {identity.emails.advisory}
        </a>
        <a className="site-btn site-btn-ghost" href={`tel:${identity.phones[1].tel}`}>
          {identity.phones[1].display}
        </a>
        <a className="site-btn site-btn-ghost" href={identity.phones[1].wa} target="_blank" rel="noreferrer">
          WhatsApp {identity.phones[1].display}
        </a>
      </div>
    </section>
  )
}

function AboutPage() {
  const currentRoles = career.filter((item) => item.period.includes('Present'))
  const earlierRoles = career.filter((item) => !item.period.includes('Present'))

  return (
    <section className="site-wrap site-page">
      <p className="site-kicker">About</p>
      <h1>HR leadership across plants and groups</h1>
      <p className="site-lede">{about.summary}</p>
      <p>{about.specialism}</p>
      <ul className="site-plain-list">
        {about.highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <h2>Current roles</h2>
      <div className="site-timeline">
        {currentRoles.map((item) => (
          <RoleBlock key={`${item.org}-${item.period}`} item={item} />
        ))}
      </div>

      <h2>Earlier experience</h2>
      <div className="site-timeline">
        {earlierRoles.map((item) => (
          <RoleBlock key={`${item.org}-${item.period}`} item={item} />
        ))}
      </div>

      <h2>Education</h2>
      <div className="site-edu">
        {education.map((item) => (
          <article key={item.school}>
            <h3>
              {item.credential} — {item.school}
            </h3>
          </article>
        ))}
      </div>

      <h2>Organisations Served</h2>
      <ul className="site-plain-list">
        {advisory.organisationsServed.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  )
}

function RoleBlock({ item }: { item: (typeof career)[number] }) {
  return (
    <article>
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
        <div className="site-actions">
          <a className="site-btn" href={resumePdf} download="Yaxay-Gajjar-CHRO-Resume.pdf">
            Download PDF
          </a>
          <button type="button" className="site-btn site-btn-ghost" onClick={() => window.print()}>
            Print resume
          </button>
        </div>
      </div>
      <p className="site-lede">
        Group CHRO, AtomSource Industries · Founder, PeopleAxis Advisory · Surat, India
      </p>
      <p>
        {identity.emails.chro} · {identity.phones[0].display}
      </p>
      <h2>Summary</h2>
      <p>{about.summary}</p>
      <p>{hiringNote}</p>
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
          {item.credential} — {item.school}
        </p>
      ))}
    </section>
  )
}

function ContactPage() {
  return (
    <section className="site-wrap site-page">
      <p className="site-kicker">Contact</p>
      <h1>Write to the right office</h1>
      <p className="site-lede">
        Use the corporate office for AtomSource matters, and PeopleAxis Advisory for consulting. Replies are
        usually sent within 1–2 business days.
      </p>
      <div className="site-contact-grid">
        <article>
          <h2>Group CHRO / Corporate office</h2>
          <p>AtomSource Industries</p>
          <a href={`mailto:${identity.emails.chro}`}>{identity.emails.chro}</a>
          <a href={`tel:${identity.phones[0].tel}`}>{identity.phones[0].display}</a>
        </article>
        <article>
          <h2>PeopleAxis Advisory</h2>
          <p>Independent HR advisory</p>
          <a href={`mailto:${identity.emails.advisory}`}>{identity.emails.advisory}</a>
          <a href={`tel:${identity.phones[1].tel}`}>{identity.phones[1].display}</a>
          <a href={identity.phones[1].wa} target="_blank" rel="noreferrer">
            WhatsApp {identity.phones[1].display}
          </a>
        </article>
      </div>
    </section>
  )
}

export function SiteApp({ page, id }: { page: string; id?: string }) {
  const view =
    page === 'work' ? (
      <WorkPage />
    ) : page === 'case' && id ? (
      <CasePage id={id} />
    ) : page === 'advisory' ? (
      <AdvisoryPage />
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
