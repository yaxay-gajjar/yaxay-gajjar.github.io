import { useMemo, useState } from 'react'
import { HashLink } from '../components/HashLink'
import {
  about,
  career,
  education,
  identity,
  portraitSrc,
  practiceNote,
  proofPoints,
  systems,
} from '../data/content'

export function ProofHome() {
  return (
    <div className="site-interactive">
      <section className="proof-shell proof-hero">
        <div>
          <p className="proof-pill">
            <i />
            Group CHRO at AtomSource Industries, Surat
          </p>
          <h1 className="proof-display">Yaxay Gajjar</h1>
          <h2>I make HR systems hold.</h2>
          <p>
            Onboarding, payroll, screening, and statutory control — designed end to end, then held to a
            record that can be produced when someone asks for it.
          </p>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginTop: 28, alignItems: 'center' }}>
            <HashLink to="/proof/work" className="proof-btn proof-btn-primary">
              See the work
            </HashLink>
            <HashLink to="/proof/about" style={{ color: 'var(--accent)', fontWeight: 700, textDecoration: 'none' }}>
              More about me
            </HashLink>
          </div>
        </div>
        <aside className="proof-panel" style={{ padding: 18 }}>
          <img className="proof-portrait" src={portraitSrc} alt="Yaxay Gajjar" width={800} height={800} />
          <dl style={{ display: 'grid', gap: 10, margin: '16px 0 0', fontSize: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
              <dt style={{ color: 'var(--muted)' }}>Role</dt>
              <dd style={{ margin: 0 }}>Group CHRO, AtomSource</dd>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
              <dt style={{ color: 'var(--muted)' }}>Based in</dt>
              <dd style={{ margin: 0 }}>{identity.location}</dd>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
              <dt style={{ color: 'var(--muted)' }}>Practice</dt>
              <dd style={{ margin: 0 }}>PeopleAxis Advisory</dd>
            </div>
          </dl>
        </aside>
      </section>

      <section className="proof-shell proof-section">
        <h2 className="proof-display">
          Same standard.
          <span style={{ display: 'block', color: 'var(--accent)' }}>A record you can produce.</span>
        </h2>
        <p style={{ maxWidth: 640, color: 'var(--muted)', lineHeight: 1.75 }}>
          These figures are from the career record. Hiring improved through process and technology.
          Statutory audits stayed clean.
        </p>
        <div className="proof-metrics">
          {proofPoints.map((item) => (
            <article key={item.label} className="proof-panel proof-metric">
              <p style={{ margin: 0, color: 'var(--muted)' }}>{item.label}</p>
              <strong>{item.value}</strong>
              <p style={{ margin: '8px 0 0', color: 'var(--ink-soft)' }}>{item.note}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="proof-shell proof-section">
        <h2 className="proof-display">Selected work</h2>
        <p style={{ color: 'var(--muted)', maxWidth: 560 }}>
          Four operating systems: group onboarding, payroll governance, candidate screening, and multi-state policy.
        </p>
        <div style={{ display: 'grid', gap: 14, marginTop: 24 }}>
          {systems.map((system) => (
            <HashLink
              key={system.id}
              to={`/proof/work/${system.id}`}
              className="proof-panel proof-case"
              style={{ color: 'var(--ink)', textDecoration: 'none' }}
            >
              <div>
                <p style={{ margin: 0, color: 'var(--muted)' }}>{system.org}</p>
                <h3 style={{ margin: '8px 0', fontSize: 28, letterSpacing: '-0.03em' }}>{system.title}</h3>
                <p style={{ color: 'var(--ink-soft)', lineHeight: 1.7 }}>{system.architecture}</p>
              </div>
              <div className="proof-arch">
                {system.stages.map((stage) => (
                  <span key={stage.id}>
                    {stage.step} · {stage.title}
                  </span>
                ))}
              </div>
            </HashLink>
          ))}
        </div>
      </section>

      <section className="proof-shell proof-section">
        <h2 className="proof-display">I build the parts that have to hold.</h2>
        <p style={{ color: 'var(--muted)', maxWidth: 640, lineHeight: 1.75 }}>{about.specialism}</p>
        <div className="proof-grid-3" style={{ marginTop: 24 }}>
          {[
            { title: 'Joining files that stay complete', text: 'Public intake, employee codes, PDF vaults, and a master record across Google Workspace and Microsoft 365.' },
            { title: 'Payroll that closes on one sheet', text: 'Attendance reconciliation, monthly salary register control, and Odoo ERP governance for HGEL and Qbits Energy.' },
            { title: 'Compliance that survives an inspection', text: 'Gujarat and Maharashtra handbooks, PF/ESIC controls, and KRAs that make accountability explicit.' },
          ].map((item) => (
            <article key={item.title} className="proof-panel proof-principle">
              <h3 style={{ marginTop: 0 }}>{item.title}</h3>
              <p style={{ color: 'var(--muted)', lineHeight: 1.7 }}>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="proof-shell proof-section">
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'end' }}>
          <h2 className="proof-display">Experience</h2>
          <HashLink to="/proof/resume" style={{ color: 'var(--accent)', fontWeight: 700, textDecoration: 'none' }}>
            Read the resume →
          </HashLink>
        </div>
        <div style={{ display: 'grid', gap: 10, marginTop: 24 }}>
          {career.slice(0, 4).map((item) => (
            <article key={item.role + item.org} className="proof-panel" style={{ padding: 18, display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
              <div>
                <h3 style={{ margin: 0 }}>{item.role}</h3>
                <p style={{ margin: '6px 0 0', color: 'var(--ink-soft)' }}>{item.org}</p>
              </div>
              <p style={{ margin: 0, color: 'var(--muted)' }}>{item.period}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

export function ProofWork({ workId }: { workId?: string }) {
  const initial = systems.find((item) => item.id === workId)?.id ?? systems[0].id
  const [systemId, setSystemId] = useState(initial)
  const [stageId, setStageId] = useState(systems.find((item) => item.id === initial)?.stages[0].id ?? systems[0].stages[0].id)
  const [tab, setTab] = useState<'Problem' | 'Architecture' | 'Impact'>('Problem')
  const system = useMemo(() => systems.find((item) => item.id === systemId) ?? systems[0], [systemId])
  const stage = system.stages.find((item) => item.id === stageId) ?? system.stages[0]
  const copy = tab === 'Problem' ? system.problem : tab === 'Architecture' ? system.architecture : system.impact

  return (
    <div className="proof-shell proof-section site-interactive">
      <h1 className="proof-display" style={{ fontSize: 'clamp(2.6rem, 6vw, 4.4rem)' }}>Work</h1>
      <p style={{ color: 'var(--muted)', maxWidth: 640, lineHeight: 1.75 }}>
        Four HR operating systems, shown by architecture first. Select a system, then walk the pipeline.
      </p>
      <div className="proof-grid-2" style={{ marginTop: 24 }}>
        {systems.map((item) => (
          <button
            key={item.id}
            type="button"
            className="proof-panel"
            onClick={() => {
              setSystemId(item.id)
              setStageId(item.stages[0].id)
              setTab('Problem')
            }}
            style={{
              padding: 18,
              textAlign: 'left',
              color: 'var(--ink)',
              cursor: 'pointer',
              borderColor: item.id === system.id ? 'var(--accent)' : 'var(--line)',
            }}
          >
            <p style={{ margin: 0, color: 'var(--muted)' }}>{item.org}</p>
            <h2 style={{ margin: '8px 0 0', fontSize: 22 }}>{item.title}</h2>
          </button>
        ))}
      </div>

      <article className="proof-panel" style={{ marginTop: 24, padding: 22 }}>
        <p style={{ color: 'var(--accent)', margin: 0 }}>{system.pipelineLabel}</p>
        <h2 className="proof-display" style={{ fontSize: 36, margin: '8px 0 18px' }}>{system.title}</h2>
        <div className="proof-stage-row">
          {system.stages.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={item.id === stage.id}
              onClick={() => setStageId(item.id)}
            >
              <span style={{ color: 'var(--accent)', fontSize: 12 }}>Step {item.step}</span>
              <strong style={{ display: 'block', marginTop: 6 }}>{item.title}</strong>
              <span style={{ color: 'var(--muted)', fontSize: 13 }}>{item.summary}</span>
            </button>
          ))}
        </div>
        <p style={{ color: 'var(--ink-soft)', lineHeight: 1.75 }}>{stage.detail}</p>
        <div className="proof-tabs" style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 12 }}>
          {(['Problem', 'Architecture', 'Impact'] as const).map((item) => (
            <button key={item} type="button" aria-selected={tab === item} onClick={() => setTab(item)}>
              {item}
            </button>
          ))}
        </div>
        <p style={{ color: 'var(--ink-soft)', lineHeight: 1.75 }}>{copy}</p>
      </article>
    </div>
  )
}

export function ProofAbout() {
  return (
    <div className="proof-shell proof-section site-interactive proof-grid-2">
      <div>
        <h1 className="proof-display" style={{ fontSize: 'clamp(2.8rem, 6vw, 4.6rem)' }}>About</h1>
        <p style={{ color: 'var(--ink-soft)', lineHeight: 1.8, fontSize: 18 }}>{about.summary}</p>
        <p style={{ color: 'var(--muted)', lineHeight: 1.8 }}>{about.specialism}</p>
        <ul>
          {about.highlights.map((item) => (
            <li key={item} style={{ marginBottom: 8, color: 'var(--ink-soft)' }}>{item}</li>
          ))}
        </ul>
        <p style={{ fontWeight: 700 }}>Most of the work is structure: records, payroll inputs, and rules a plant can follow.</p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 20 }}>
          <HashLink to="/proof/resume" className="proof-btn proof-btn-primary">Read my resume</HashLink>
          <HashLink to="/proof/contact" className="proof-btn proof-btn-ghost">Get in touch</HashLink>
        </div>
      </div>
      <aside className="proof-panel" style={{ padding: 16 }}>
        <img className="proof-portrait" src={portraitSrc} alt="Yaxay Gajjar" width={800} height={800} />
        <p style={{ color: 'var(--muted)' }}>{practiceNote.body}</p>
      </aside>
    </div>
  )
}

export function ProofResume() {
  return (
    <div className="proof-shell proof-section site-interactive">
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
        <div>
          <h1 className="proof-display" style={{ fontSize: 'clamp(2.6rem, 6vw, 4.4rem)', marginBottom: 8 }}>{identity.name}</h1>
          <p style={{ color: 'var(--ink-soft)', marginTop: 0 }}>Group CHRO · HR Systems · PeopleAxis Advisory</p>
        </div>
        <button className="proof-btn proof-btn-primary" type="button" onClick={() => window.print()}>
          Print resume
        </button>
      </div>
      <p style={{ color: 'var(--muted)', maxWidth: 720, lineHeight: 1.75 }}>{about.summary}</p>
      <div className="proof-metrics">
        {proofPoints.map((item) => (
          <div key={item.label} className="proof-panel proof-metric">
            <p style={{ margin: 0, color: 'var(--muted)' }}>{item.label}</p>
            <strong>{item.value}</strong>
          </div>
        ))}
      </div>
      <h2 style={{ marginTop: 40 }}>Experience</h2>
      {career.map((item) => (
        <article key={item.role + item.org} style={{ borderTop: '1px solid var(--line)', padding: '18px 0' }}>
          <p style={{ color: 'var(--muted)', margin: 0 }}>{item.period}</p>
          <h3 style={{ margin: '6px 0' }}>{item.role}, {item.org}</h3>
          <ul>
            {item.points.map((point) => (
              <li key={point} style={{ color: 'var(--ink-soft)', lineHeight: 1.7 }}>{point}</li>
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
    </div>
  )
}

export function ProofContact() {
  const [copied, setCopied] = useState(false)
  const email = identity.emails.chro

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="proof-shell proof-section site-interactive proof-grid-2">
      <div>
        <p style={{ color: 'var(--muted)' }}>Contact</p>
        <h1 className="proof-display" style={{ fontSize: 'clamp(2.4rem, 5vw, 4rem)' }}>
          If the people system has to hold, let’s talk.
        </h1>
        <p style={{ color: 'var(--muted)', lineHeight: 1.75 }}>
          Group CHRO work at AtomSource, or an advisory conversation through PeopleAxis.
        </p>
        <p style={{ fontSize: 22, fontWeight: 700 }}>{email}</p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button className="proof-btn proof-btn-primary" type="button" onClick={copyEmail}>
            {copied ? 'Email copied' : 'Copy email'}
          </button>
          <a className="proof-btn proof-btn-ghost" href={`mailto:${email}`}>Write email</a>
        </div>
        <p style={{ color: 'var(--muted)' }}>Advisory: {identity.emails.advisory}</p>
      </div>
      <aside className="proof-panel" style={{ padding: 22 }}>
        <p>Open to group HR leadership and PeopleAxis advisory engagements.</p>
        <p>Based in {identity.location}</p>
        {identity.phones.map((phone) => (
          <p key={phone.tel}>
            <a href={phone.wa} style={{ color: 'var(--accent)' }}>{phone.display}</a>
          </p>
        ))}
        <p>
          <a href={identity.linkedin} style={{ color: 'var(--accent)' }} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </p>
      </aside>
    </div>
  )
}
