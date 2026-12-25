import { Check, Copy, Mail, Phone } from 'lucide-react'
import { useState } from 'react'
import { Reveal } from '../components/Reveal'
import { useAppState } from '../context/AppProviders'
import { identity, modeCopy } from '../data/content'

export function ContactPage() {
  const { mode } = useAppState()
  const copy = modeCopy[mode]
  const email = identity.emails[mode]
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="site-interactive pb-20 pt-10">
      <div className="site-shell">
        <Reveal>
          <p className="eyebrow">05 / Contact</p>
          <h1 className="display mt-3 text-[clamp(2.4rem,5vw,4.2rem)]">Contact & Executive Brief</h1>
          <p className="mt-4 max-w-2xl leading-8" style={{ color: 'var(--ink-soft)' }}>
            {copy.contactCta}. The email address follows the Executive CHRO / PeopleAxis Advisory switch.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="panel p-6">
            <p className="text-[10px] tracking-[0.18em] uppercase" style={{ color: 'var(--accent)' }}>
              {copy.emailLabel}
            </p>
            <p className="mt-3 break-all text-2xl font-semibold">{email}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button className="btn btn-primary" type="button" onClick={copyEmail}>
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? 'Email copied' : 'Copy Email'}
              </button>
              <a className="btn btn-ghost" href={`mailto:${email}`}>
                <Mail size={16} />
                Write email
              </a>
            </div>
            {copied && (
              <p className="mt-3 text-sm" role="status" style={{ color: 'var(--accent)' }}>
                Copied {email} to the clipboard.
              </p>
            )}
          </div>

          <div className="panel p-6">
            <p className="text-[10px] tracking-[0.18em] uppercase" style={{ color: 'var(--accent)' }}>
              Direct line
            </p>
            <div className="mt-4 grid gap-3">
              {identity.phones.map((phone) => (
                <div key={phone.tel} className="flex flex-wrap items-center justify-between gap-3 border-b pb-3" style={{ borderColor: 'var(--line)' }}>
                  <a href={`tel:${phone.tel}`} className="inline-flex items-center gap-2 no-underline" style={{ color: 'var(--ink)' }}>
                    <Phone size={16} />
                    {phone.display}
                  </a>
                  <a className="btn btn-ghost" href={phone.wa} target="_blank" rel="noreferrer">
                    WhatsApp
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <a className="panel p-6 no-underline" href={identity.linkedin} target="_blank" rel="noreferrer" style={{ color: 'var(--ink)' }}>
            <p className="text-[10px] tracking-[0.18em] uppercase" style={{ color: 'var(--muted)' }}>
              LinkedIn
            </p>
            <p className="mt-2 text-lg font-semibold">Yaxay B. Gajjar</p>
            <p className="mt-1 text-sm" style={{ color: 'var(--ink-soft)' }}>
              linkedin.com/in/yaxay-b-gajjar-7442921a6
            </p>
          </a>
          <a
            className="panel p-6 no-underline"
            href={identity.peopleAxisLinkedin}
            target="_blank"
            rel="noreferrer"
            style={{ color: 'var(--ink)' }}
          >
            <p className="text-[10px] tracking-[0.18em] uppercase" style={{ color: 'var(--muted)' }}>
              Practice
            </p>
            <p className="mt-2 text-lg font-semibold">PeopleAxis Advisory</p>
            <p className="mt-1 text-sm" style={{ color: 'var(--ink-soft)' }}>
              Independent HR advisory · Surat
            </p>
          </a>
        </div>

        <div className="panel mt-6 flex flex-col gap-4 p-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="display text-3xl">Print-friendly executive profile</h2>
            <p className="mt-2 text-sm leading-7" style={{ color: 'var(--ink-soft)' }}>
              Opens the browser print dialog with a clean resume layout of verified roles, systems, education,
              and contact details.
            </p>
          </div>
          <button className="btn btn-primary" type="button" onClick={() => window.print()}>
            Print Executive Brief
          </button>
        </div>
      </div>
    </div>
  )
}
