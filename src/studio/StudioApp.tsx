import { ArrowDown, ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { HashLink } from '../components/HashLink'
import {
  about,
  career,
  howIWork,
  identity,
  portraitSrc,
  practiceNote,
  proofPoints,
  studioNav,
  systems,
  teams,
} from '../data/content'

function StudioHeader({ page }: { page: string }) {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const close = () => setOpen(false)
    window.addEventListener('hashchange', close)
    return () => window.removeEventListener('hashchange', close)
  }, [])

  return (
    <header className="studio-wrap studio-header no-print">
      <HashLink to="/studio" className="studio-wordmark">
        GAJJAR<span>.</span>
      </HashLink>
      <nav className="studio-nav" aria-label="Studio">
        {studioNav.map((item) => (
          <HashLink
            key={item.href}
            to={item.href}
            aria-current={page === (item.section === 'top' ? 'home' : item.section) ? 'page' : undefined}
          >
            {item.label}
          </HashLink>
        ))}
      </nav>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <HashLink to="/" className="studio-versions">Versions</HashLink>
        <button className="studio-resume" type="button" onClick={() => window.print()} style={{ background: 'transparent', cursor: 'pointer' }}>
          Resume <ArrowUpRight size={16} />
        </button>
        <button
          type="button"
          className="studio-menu-btn"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>
      {open && (
        <nav
          aria-label="Studio mobile"
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            background: '#0b0c0d',
            borderBottom: '1px solid rgba(255,255,255,0.12)',
            padding: '8px 20px 16px',
          }}
        >
          {studioNav.map((item) => (
            <HashLink key={item.href} to={item.href} className="studio-resume" style={{ display: 'flex', border: 0, padding: '12px 0' }}>
              {item.label}
            </HashLink>
          ))}
          <HashLink to="/proof" className="studio-resume" style={{ display: 'flex', border: 0 }}>
            Open Proof version
          </HashLink>
        </nav>
      )}
    </header>
  )
}

export function StudioHome({ page }: { page: string }) {
  const [featured, setFeatured] = useState(0)
  const [openWork, setOpenWork] = useState<string | null>(howIWork[0].title)
  const current = systems[featured] ?? systems[0]

  useEffect(() => {
    const section = page === 'home' ? 'top' : page
    const node = document.getElementById(section)
    if (node) {
      const top = node.getBoundingClientRect().top + window.scrollY - 96
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
    }
  }, [page])

  return (
    <div className="site-interactive">
      <StudioHeader page={page} />
      <section id="top" className="studio-wrap studio-hero">
        <div>
          <p className="studio-kicker">Group CHRO</p>
          <h1>
            Yaxay
            <br />
            Gajjar.
          </h1>
          <p style={{ marginTop: 16 }}>{identity.location}</p>
        </div>
        <div className="studio-orbit" aria-hidden={false}>
          <span className="studio-ring" />
          <span className="studio-ring-2" />
          <span className="studio-dot a" />
          <span className="studio-dot b" />
          <span className="studio-dot c" />
          <img src={portraitSrc} alt="Yaxay Gajjar" width={800} height={800} />
        </div>
        <div>
          <h2>Making complex people operations simple.</h2>
          <p>
            Many units. Strict statutes. Long employee journeys. I turn group HR, payroll, and compliance
            into one operating system a plant can actually run.
          </p>
          <HashLink to="/studio/work" className="studio-cta">
            View selected work <ArrowDown size={16} />
          </HashLink>
        </div>
      </section>

      <div className="studio-wrap studio-featured">
        <div>
          <p className="studio-kicker">Featured work</p>
          <p style={{ margin: '8px 0 0', color: 'var(--muted)' }}>
            0{featured + 1} / 0{systems.length}
          </p>
        </div>
        <HashLink to={`/studio/case/${current.id}`} style={{ color: 'var(--ink)', textDecoration: 'none' }}>
          <strong style={{ fontSize: 22 }}>{current.title}</strong>
          <div style={{ color: 'var(--muted)' }}>{current.org}</div>
        </HashLink>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            type="button"
            className="studio-menu-btn"
            style={{ display: 'grid', placeItems: 'center' }}
            aria-label="Previous work"
            onClick={() => setFeatured((value) => (value + systems.length - 1) % systems.length)}
          >
            ←
          </button>
          <button
            type="button"
            className="studio-menu-btn"
            style={{ display: 'grid', placeItems: 'center' }}
            aria-label="Next work"
            onClick={() => setFeatured((value) => (value + 1) % systems.length)}
          >
            →
          </button>
        </div>
      </div>

      <div className="studio-wrap">
        <p className="studio-kicker">Teams I’ve worked with</p>
        <div className="studio-teams">
          {teams.map((team) => (
            <span key={team}>{team}</span>
          ))}
        </div>
      </div>

      <section id="work" className="studio-wrap studio-section">
        <h2>Selected work</h2>
        {systems.map((system, index) => (
          <article key={system.id} className="studio-case">
            <div>
              <p className="studio-kicker">{system.org}</p>
              <h3>{system.title}</h3>
              <p style={{ color: 'var(--muted)', lineHeight: 1.7 }}>{system.problem}</p>
              <p style={{ color: 'var(--muted)' }}>{system.impact}</p>
              <HashLink to={`/studio/case/${system.id}`} className="studio-cta" style={{ marginTop: 12 }}>
                View case study <ArrowUpRight size={16} />
              </HashLink>
            </div>
            <div className="studio-visual">
              <span style={{ color: 'var(--accent)', letterSpacing: '0.14em', fontSize: 12 }}>0{index + 1} / 04</span>
              <strong>{system.pipelineLabel}</strong>
              {system.stages.map((stage) => (
                <div key={stage.id} style={{ color: 'var(--muted)' }}>
                  {stage.step} · {stage.title}
                </div>
              ))}
            </div>
          </article>
        ))}
      </section>

      <section id="about" className="studio-wrap studio-section studio-about">
        <div>
          <h2>About me</h2>
          <img src={portraitSrc} alt="Yaxay Gajjar" width={180} height={180} />
          <p>
            <button className="studio-cta" type="button" onClick={() => window.print()} style={{ border: 0, cursor: 'pointer' }}>
              Print resume
            </button>
          </p>
        </div>
        <div>
          <p style={{ fontSize: 22, lineHeight: 1.6 }}>{about.summary}</p>
          <p style={{ color: 'var(--muted)', lineHeight: 1.75 }}>{about.specialism}</p>
          <p style={{ color: 'var(--muted)', lineHeight: 1.75 }}>{practiceNote.body}</p>
          <div className="studio-stats">
            {proofPoints.map((item) => (
              <div key={item.label}>
                <strong>{item.value}</strong>
                <span style={{ color: 'var(--muted)' }}>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="studio-wrap studio-section">
        <h2>How I work</h2>
        <div className="studio-acc">
          {howIWork.map((item) => {
            const open = openWork === item.title
            return (
              <div key={item.title}>
                <button type="button" aria-expanded={open} onClick={() => setOpenWork(open ? null : item.title)}>
                  <span style={{ color: open ? 'var(--accent)' : 'var(--ink)' }}>{item.title}</span>
                  <span>{open ? '×' : '+'}</span>
                </button>
                {open && (
                  <div style={{ paddingBottom: 16 }}>
                    <p>{item.text}</p>
                    <HashLink to={`/studio/case/${item.caseId}`} style={{ color: 'var(--accent)' }}>
                      Explore the case study
                    </HashLink>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </section>

      <section className="studio-wrap studio-section">
        <h2>On the record</h2>
        <p style={{ color: 'var(--muted)', maxWidth: 640, lineHeight: 1.75 }}>
          The career record, not a set of borrowed quotes. These are the outcomes already documented.
        </p>
        <div className="studio-stats">
          {about.highlights.map((item) => (
            <p key={item} style={{ color: 'var(--ink)', lineHeight: 1.6 }}>{item}</p>
          ))}
        </div>
        <p style={{ color: 'var(--muted)' }}>
          Current seat: {career[0].role}, {career[0].org}.
        </p>
      </section>

      <section id="contact" className="studio-wrap studio-section studio-talk">
        <h2>
          Let’s
          <br />
          talk.
        </h2>
        <p style={{ color: 'var(--muted)' }}>Group CHRO work in Surat, and PeopleAxis advisory for manufacturing and MSME teams.</p>
        <p>
          <a href={`mailto:${identity.emails.chro}`} style={{ color: 'var(--accent)', fontSize: 22 }}>
            {identity.emails.chro}
          </a>
        </p>
        <p>
          <a href={`mailto:${identity.emails.advisory}`} style={{ color: 'var(--accent)' }}>
            {identity.emails.advisory}
          </a>
        </p>
        <p>
          <a href={identity.linkedin} style={{ color: 'var(--ink)' }} target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
        </p>
        <div className="studio-giant">GAJJAR.</div>
      </section>

      <footer className="studio-wrap studio-footer no-print">
        <span>GAJJAR.</span>
        <span>{identity.location}</span>
        <HashLink to="/proof" style={{ color: 'var(--accent)' }}>Proof version</HashLink>
      </footer>
    </div>
  )
}

export function StudioCase({ caseId }: { caseId: string }) {
  const system = useMemo(() => systems.find((item) => item.id === caseId) ?? systems[0], [caseId])

  return (
    <div className="site-interactive">
      <StudioHeader page="work" />
      <article className="studio-wrap studio-case-page">
        <HashLink to="/studio/work" className="studio-back" style={{ color: 'var(--muted)' }}>← Work</HashLink>
        <p className="studio-kicker">{system.org}</p>
        <h1
          style={{
            fontFamily: 'Anton, Impact, sans-serif',
            fontSize: 'clamp(3rem, 8vw, 6rem)',
            lineHeight: 0.88,
            color: 'var(--accent)',
            textTransform: 'uppercase',
            margin: '12px 0',
          }}
        >
          {system.title}
        </h1>
        <p style={{ maxWidth: 640, fontSize: 22, lineHeight: 1.5 }}>{system.architecture}</p>
        <div className="studio-visual" style={{ marginTop: 28 }}>
          <strong>{system.pipelineLabel}</strong>
          {system.stages.map((stage) => (
            <div key={stage.id}>
              <span style={{ color: 'var(--accent)' }}>{stage.step}</span> {stage.title} — {stage.summary}
            </div>
          ))}
        </div>
        <dl className="studio-meta">
          <div>
            <dt>Role</dt>
            <dd>HR systems architect</dd>
          </div>
          <div>
            <dt>Organisation</dt>
            <dd>{system.org}</dd>
          </div>
          <div>
            <dt>Scope</dt>
            <dd>{system.tags.join(' · ')}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>Operating system on record</dd>
          </div>
        </dl>
        <div className="studio-story">
          <div>
            <h3>The problem</h3>
            <p style={{ color: 'var(--muted)', lineHeight: 1.7 }}>{system.problem}</p>
          </div>
          <div>
            <h3>What I built</h3>
            <p style={{ color: 'var(--muted)', lineHeight: 1.7 }}>{system.architecture}</p>
          </div>
          <div>
            <h3>Outcome</h3>
            <p style={{ color: 'var(--muted)', lineHeight: 1.7 }}>{system.impact}</p>
          </div>
        </div>
        <ol style={{ marginTop: 36, paddingLeft: 18 }}>
          {system.stages.map((stage) => (
            <li key={stage.id} style={{ marginBottom: 16 }}>
              <strong>{stage.title}</strong>
              <p style={{ color: 'var(--muted)' }}>{stage.detail}</p>
            </li>
          ))}
        </ol>
      </article>
    </div>
  )
}
