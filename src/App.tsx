import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import {
  advisory,
  career,
  cases,
  contacts,
  currentRoles,
  education,
  moods,
  organisations,
  processSteps,
  profile,
  proof,
  verticals,
  type MoodId,
} from './data'
import {
  AboutIcon,
  AdvisoryIcon,
  CloseIcon,
  ContactIcon,
  ProcessIcon,
  WorkIcon,
} from './icons'

type PanelId = 'work' | 'process' | 'about' | 'advisory' | 'contact' | null

const resumeHref = '/Yaxay-Gajjar-CHRO-Resume.pdf'
const resumeName = 'Yaxay-Gajjar-CHRO-Resume.pdf'

async function copyText(value: string) {
  try {
    await navigator.clipboard.writeText(value)
    return true
  } catch {
    const area = document.createElement('textarea')
    area.value = value
    document.body.appendChild(area)
    area.select()
    const ok = document.execCommand('copy')
    area.remove()
    return ok
  }
}

function CaseCard({
  item,
  onOpen,
}: {
  item: (typeof cases)[number]
  onOpen: (id: string) => void
}) {
  return (
    <button type="button" className="device-card" onClick={() => onOpen(item.id)}>
      <div className="device-bar">
        <i />
        <i />
        <i />
        <span>{item.org}</span>
      </div>
      <div className="device-body">
        <small>Case study</small>
        <h3>{item.title}</h3>
        <p>{item.problem}</p>
        <div className="tag-row">
          {item.tags.map((tag) => (
            <span className="tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </button>
  )
}

function PanelShell({
  open,
  paper,
  labelledBy,
  onClose,
  children,
  wide,
}: {
  open: boolean
  paper?: boolean
  labelledBy: string
  onClose: () => void
  children: ReactNode
  wide?: boolean
}) {
  const startY = useRef<number | null>(null)

  return (
    <article
      className={`panel${paper ? ' paper' : ''}${wide ? ' compare' : ''}${open ? ' on' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelledBy}
      aria-hidden={!open}
      onTouchStart={(event) => {
        startY.current = event.touches[0]?.clientY ?? null
      }}
      onTouchEnd={(event) => {
        if (startY.current == null) return
        const end = event.changedTouches[0]?.clientY ?? startY.current
        if (end - startY.current > 80) onClose()
        startY.current = null
      }}
    >
      <div className="drag-handle" aria-hidden="true" />
      {children}
    </article>
  )
}

export default function App() {
  const [panel, setPanel] = useState<PanelId>(null)
  const [caseId, setCaseId] = useState<string | null>(null)
  const [step, setStep] = useState(0)
  const [moodIndex, setMoodIndex] = useState(0)
  const [copied, setCopied] = useState<string | null>(null)
  const mood = moods[moodIndex]
  const selectedCase = useMemo(() => cases.find((item) => item.id === caseId) ?? null, [caseId])

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    if (!fine) return
    let frame = 0
    let targetX = window.innerWidth * 0.72
    let targetY = window.innerHeight * 0.28
    let currentX = targetX
    let currentY = targetY

    const tick = () => {
      currentX += (targetX - currentX) * 0.08
      currentY += (targetY - currentY) * 0.08
      document.documentElement.style.setProperty('--spot-x', `${currentX}px`)
      document.documentElement.style.setProperty('--spot-y', `${currentY}px`)
      frame = requestAnimationFrame(tick)
    }

    const onMove = (event: PointerEvent) => {
      targetX = event.clientX
      targetY = event.clientY
    }

    frame = requestAnimationFrame(tick)
    window.addEventListener('pointermove', onMove)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = panel ? 'hidden' : ''
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPanel(null)
        setCaseId(null)
      }
      if (panel === 'process') {
        if (event.key === 'ArrowRight') setStep((value) => Math.min(4, value + 1))
        if (event.key === 'ArrowLeft') setStep((value) => Math.max(0, value - 1))
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [panel])

  const openPanel = (id: PanelId) => {
    setPanel(id)
    if (id !== 'work') setCaseId(null)
  }

  const closePanel = () => {
    setPanel(null)
    setCaseId(null)
  }

  const cycleMood = () => setMoodIndex((value) => (value + 1) % moods.length)

  const handleCopy = async (label: string, value: string) => {
    const ok = await copyText(value)
    if (ok) {
      setCopied(label)
      window.setTimeout(() => setCopied(null), 1600)
    }
  }

  const scrollToWork = () => {
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="app" data-mood={mood.id as MoodId}>
      <div className="spot" aria-hidden="true" />

      <header className="topbar">
        <a className="brand" href="#top" aria-label="Yaxay Gajjar home">
          YAXAY<i />
        </a>
        <div className="top-actions">
          <span className="pill light-hint">Move the pointer · {mood.label}</span>
          <button type="button" className="pill" onClick={cycleMood}>
            {mood.label}
          </button>
          <a className="pill resume-pill" href={resumeHref} download={resumeName}>
            Download PDF Resume
          </a>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <p className="kicker">
              <b />
              Group CHRO · PeopleAxis Advisory · {profile.location}
            </p>
            <h1>
              Building HR systems that <em>scale</em> multi-company groups.
            </h1>
            <p className="hero-lead">{profile.lead}</p>
            <div className="hero-actions">
              <button type="button" className="cta" onClick={scrollToWork}>
                View my work
              </button>
              <button type="button" className="cta-ghost" onClick={() => openPanel('contact')}>
                Contact
              </button>
            </div>
            <div className="proof-row">
              {proof.map((item) => (
                <div className="proof" key={item.label}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="portrait-wrap">
            <div className="portrait-glow" />
            <img src="/yaxay-gajjar.png" alt="Portrait of Yaxay Gajjar" width={800} height={800} />
          </div>
        </section>

        <section className="below" id="work">
          <div className="section-head">
            <h2>
              Selected <span className="serif">work</span>
            </h2>
            <p>Four operating systems a group can inspect: joining, payroll, hiring, and statutory control.</p>
          </div>

          <div className="case-grid">
            {cases.map((item) => (
              <CaseCard
                key={item.id}
                item={item}
                onOpen={(id) => {
                  setCaseId(id)
                  setPanel('work')
                }}
              />
            ))}
          </div>

          <div className="carousel" aria-label="Case studies">
            {cases.map((item) => (
              <CaseCard
                key={item.id}
                item={item}
                onOpen={(id) => {
                  setCaseId(id)
                  setPanel('work')
                }}
              />
            ))}
          </div>

          <div className="section-head" style={{ marginTop: 36 }}>
            <h2>
              Five <span className="serif">verticals</span>
            </h2>
            <p>AtomSource Industries runs HR across five group companies from Surat.</p>
          </div>
          <div className="verticals">
            {verticals.map((item) => (
              <div className="vertical" key={item.code}>
                <b>{item.code}</b>
                <span>{item.name}</span>
              </div>
            ))}
          </div>

          <div className="entry-grid">
            <button type="button" className="entry" onClick={() => openPanel('process')}>
              <h3>How I work</h3>
              <p>A five-step CHRO operating process: diagnose, design, implement, operate, govern.</p>
            </button>
            <button type="button" className="entry" onClick={() => openPanel('about')}>
              <h3>About</h3>
              <p>Current roles, career timeline, organisations served, and education.</p>
            </button>
            <button type="button" className="entry" onClick={() => openPanel('advisory')}>
              <h3>PeopleAxis Advisory</h3>
              <p>Independent HR advisory for manufacturing units, MSMEs, and growing organisations.</p>
            </button>
          </div>
        </section>
      </main>

      <nav className="dock" aria-label="Main">
        <button type="button" className={panel === 'work' ? 'on' : ''} onClick={() => openPanel('work')}>
          <WorkIcon />
          <span>Work</span>
        </button>
        <button type="button" className={panel === 'process' ? 'on' : ''} onClick={() => openPanel('process')}>
          <ProcessIcon />
          <span>How I Work</span>
        </button>
        <button type="button" className={panel === 'about' ? 'on' : ''} onClick={() => openPanel('about')}>
          <AboutIcon />
          <span>About</span>
        </button>
        <button type="button" className={panel === 'advisory' ? 'on' : ''} onClick={() => openPanel('advisory')}>
          <AdvisoryIcon />
          <span>Advisory</span>
        </button>
        <button type="button" className="contact-btn" onClick={() => openPanel('contact')}>
          <ContactIcon />
          <span>Contact</span>
        </button>
      </nav>

      <div className={`veil${panel ? ' on' : ''}`} onClick={closePanel} />

      <PanelShell open={panel === 'work'} labelledBy="work-title" onClose={closePanel}>
        <div className="panel-head">
          <h2 id="work-title">Work</h2>
          <button type="button" className="close" aria-label="Close" onClick={closePanel}>
            <CloseIcon />
          </button>
        </div>
        <div className="panel-body">
          {selectedCase ? (
            <div className="case-detail">
              <button type="button" className="back-link" onClick={() => setCaseId(null)}>
                All case studies
              </button>
              <p className="muted">{selectedCase.org}</p>
              <h3>{selectedCase.title}</h3>
              <p className="muted">{selectedCase.problem}</p>
              <p className="muted" style={{ marginTop: 12 }}>
                {selectedCase.outcome}
              </p>
              <div className="stage-list">
                {selectedCase.stages.map((stage) => (
                  <div className="stage" key={stage.step}>
                    <b>{stage.step}</b>
                    <div>
                      <h4>{stage.title}</h4>
                      <p>{stage.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <>
              <p className="muted">Case studies and the five AtomSource verticals.</p>
              <div className="verticals" style={{ marginTop: 16 }}>
                {verticals.map((item) => (
                  <div className="vertical" key={item.code}>
                    <b>{item.code}</b>
                    <span>{item.name}</span>
                  </div>
                ))}
              </div>
              <div className="case-grid" style={{ marginTop: 8 }}>
                {cases.map((item) => (
                  <CaseCard key={item.id} item={item} onOpen={setCaseId} />
                ))}
              </div>
            </>
          )}
        </div>
      </PanelShell>

      <PanelShell open={panel === 'process'} paper labelledBy="process-title" onClose={closePanel}>
        <div className="panel-head">
          <h2 id="process-title">How I work</h2>
          <button type="button" className="close" aria-label="Close" onClick={closePanel}>
            <CloseIcon />
          </button>
        </div>
        <div className="panel-body">
          <p className="muted">A five-step CHRO operating process. The same sequence is used in group HR and in advisory work.</p>
          <div className="steps" role="tablist" aria-label="Process steps">
            {processSteps.map((item, index) => (
              <button
                key={item.step}
                type="button"
                role="tab"
                aria-selected={step === index}
                className={step === index ? 'on' : ''}
                onClick={() => setStep(index)}
              >
                {item.title}
              </button>
            ))}
          </div>
          <div className="step-copy">
            <p className="muted">{processSteps[step].step}</p>
            <h3>{processSteps[step].title}</h3>
            <p className="muted">{processSteps[step].text}</p>
            <p className="muted" style={{ marginTop: 12 }}>
              {processSteps[step].detail}
            </p>
          </div>
          <div className="step-nav">
            <button type="button" onClick={() => setStep((value) => Math.max(0, value - 1))} disabled={step === 0}>
              Previous
            </button>
            <button
              type="button"
              className="primary"
              onClick={() => setStep((value) => Math.min(4, value + 1))}
              disabled={step === 4}
            >
              Next
            </button>
          </div>
        </div>
      </PanelShell>

      <PanelShell open={panel === 'about'} labelledBy="about-title" onClose={closePanel}>
        <div className="panel-head">
          <h2 id="about-title">About</h2>
          <button type="button" className="close" aria-label="Close" onClick={closePanel}>
            <CloseIcon />
          </button>
        </div>
        <div className="panel-body">
          <div className="about-grid">
            <div className="card">
              <h3>{profile.legalName}</h3>
              <p>
                {profile.location} · {profile.region}
              </p>
              <p style={{ marginTop: 10 }}>{profile.summary}</p>
              <p style={{ marginTop: 10 }}>{profile.specialism}</p>
              <div className="contact-actions">
                <a className="primary" href={resumeHref} download={resumeName}>
                  Download PDF Resume
                </a>
              </div>
            </div>
            <div className="card">
              <h3>Current roles</h3>
              {currentRoles.map((role) => (
                <div key={role.org} style={{ marginTop: 12 }}>
                  <strong>
                    {role.role}, {role.org}
                  </strong>
                  <p>
                    {role.period} · {role.location}
                  </p>
                  <ul>
                    {role.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div className="card" style={{ marginTop: 14 }}>
            <h3>Career timeline</h3>
            <div className="timeline">
              {career.map((item) => (
                <div className="time-item" key={`${item.period}-${item.role}-${item.org}`}>
                  <time>{item.period}</time>
                  <div>
                    <strong>
                      {item.role} — {item.org}
                    </strong>
                    <span>{item.note}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="about-grid" style={{ marginTop: 14 }}>
            <div className="card">
              <h3>Organisations served</h3>
              <div className="orgs">
                {organisations.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
            <div className="card">
              <h3>Education</h3>
              <div className="edu">
                {education.map((item) => (
                  <span key={item.credential}>
                    {item.credential} — {item.school}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </PanelShell>

      <PanelShell open={panel === 'advisory'} labelledBy="advisory-title" onClose={closePanel}>
        <div className="panel-head">
          <h2 id="advisory-title">PeopleAxis Advisory</h2>
          <button type="button" className="close" aria-label="Close" onClick={closePanel}>
            <CloseIcon />
          </button>
        </div>
        <div className="panel-body">
          <p className="muted">{advisory.tagline}</p>
          <p className="muted" style={{ marginTop: 10 }}>
            {advisory.overview}
          </p>
          <p className="muted" style={{ marginTop: 10 }}>
            {advisory.approach}
          </p>
          <h3 style={{ margin: '22px 0 10px', letterSpacing: '-0.03em' }}>Who it is for</h3>
          <div className="advisory-grid">
            {advisory.who.map((item) => (
              <div className="card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
          <h3 style={{ margin: '22px 0 10px', letterSpacing: '-0.03em' }}>Services</h3>
          <div className="advisory-grid">
            {advisory.services.map((item) => (
              <div className="card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
          <h3 style={{ margin: '22px 0 10px', letterSpacing: '-0.03em' }}>Engagement models</h3>
          <div className="advisory-grid">
            {advisory.engagements.map((item) => (
              <div className="card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </PanelShell>

      <PanelShell open={panel === 'contact'} labelledBy="contact-title" onClose={closePanel}>
        <div className="panel-head">
          <h2 id="contact-title">Contact</h2>
          <button type="button" className="close" aria-label="Close" onClick={closePanel}>
            <CloseIcon />
          </button>
        </div>
        <div className="panel-body">
          <p className="muted">Two paths: group HR at AtomSource, or advisory through PeopleAxis.</p>
          <div className="contact-grid" style={{ marginTop: 16 }}>
            <div className="card contact-card">
              <h3>Corporate · AtomSource</h3>
              <p>Group CHRO, AtomSource Industries</p>
              <p>{contacts.chroEmail}</p>
              <p>{contacts.chroPhone}</p>
              <div className="contact-actions">
                <button type="button" className="copy-btn" onClick={() => handleCopy('chro', contacts.chroEmail)}>
                  {copied === 'chro' ? 'Copied' : 'Copy email'}
                </button>
                <a className="mail" href={`mailto:${contacts.chroEmail}`}>
                  Write
                </a>
                <a className="mail" href={contacts.chroPhoneHref}>
                  Call
                </a>
              </div>
            </div>
            <div className="card contact-card">
              <h3>Advisory · PeopleAxis</h3>
              <p>Founder, PeopleAxis Advisory</p>
              <p>{contacts.advisoryEmail}</p>
              <p>{contacts.advisoryPhone}</p>
              <div className="contact-actions">
                <button type="button" className="copy-btn" onClick={() => handleCopy('advisory', contacts.advisoryEmail)}>
                  {copied === 'advisory' ? 'Copied' : 'Copy email'}
                </button>
                <a className="primary" href={contacts.whatsapp} target="_blank" rel="noreferrer">
                  WhatsApp
                </a>
                <a className="mail" href={contacts.peopleAxisLinkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
          <div className="card" style={{ marginTop: 14 }}>
            <h3>Personal LinkedIn</h3>
            <p>Yaxay B. Gajjar</p>
            <div className="contact-actions">
              <a className="mail" href={contacts.linkedin} target="_blank" rel="noreferrer">
                Open LinkedIn
              </a>
              <a className="primary" href={resumeHref} download={resumeName}>
                Download PDF Resume
              </a>
            </div>
          </div>
        </div>
      </PanelShell>
    </div>
  )
}
