import { useState } from 'react'
import { HashLink } from '../components/HashLink'
import { Reveal } from '../components/Reveal'
import { advisory, identity } from '../data/content'

export function AdvisoryPage() {
  const [pillar, setPillar] = useState(0)
  const [step, setStep] = useState(0)
  const activePillar = advisory.pillars[pillar]
  const activeStep = advisory.flow[step]

  return (
    <div className="site-interactive pb-20 pt-10">
      <div className="site-shell">
        <Reveal>
          <p className="eyebrow">04 / Advisory</p>
          <h1 className="display mt-3 text-[clamp(2.4rem,5vw,4.2rem)]">PeopleAxis Advisory</h1>
          <p className="mt-4 text-lg" style={{ color: 'var(--accent)' }}>
            {advisory.tagline}
          </p>
          <p className="mt-4 max-w-3xl leading-8" style={{ color: 'var(--ink-soft)' }}>
            {advisory.overview}
          </p>
          <p className="mt-4 max-w-3xl leading-8" style={{ color: 'var(--ink-soft)' }}>
            {advisory.approach}
          </p>
        </Reveal>

        <section className="mt-12">
          <h2 className="display text-4xl">Advisory pillars</h2>
          <div className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {advisory.pillars.map((item, index) => (
              <button
                key={item.title}
                type="button"
                onClick={() => setPillar(index)}
                className="panel min-h-[132px] p-4 text-left"
                style={{ borderColor: pillar === index ? 'var(--accent)' : 'var(--line)' }}
                aria-pressed={pillar === index}
              >
                <span className="text-xs" style={{ color: 'var(--accent)' }}>
                  0{index + 1}
                </span>
                <h3 className="mt-2 font-semibold leading-6">{item.title}</h3>
              </button>
            ))}
          </div>
          <div className="panel mt-4 p-5">
            <h3 className="text-xl font-semibold">{activePillar.title}</h3>
            <p className="mt-2 leading-8" style={{ color: 'var(--ink-soft)' }}>
              {activePillar.text}
            </p>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="display text-4xl">Engagement flow</h2>
          <div className="mt-6 grid gap-3 md:grid-cols-4">
            {advisory.flow.map((item, index) => (
              <button
                key={item.step}
                type="button"
                onClick={() => setStep(index)}
                className="border p-4 text-left"
                style={{
                  borderColor: step === index ? 'var(--accent)' : 'var(--line)',
                  background: step === index ? 'var(--chip)' : 'transparent',
                }}
                aria-pressed={step === index}
              >
                <span className="text-xs tracking-[0.16em] uppercase" style={{ color: 'var(--accent)' }}>
                  {item.step}
                </span>
                <span className="mt-2 block font-semibold">{item.title}</span>
              </button>
            ))}
          </div>
          <div className="panel mt-4 p-5">
            <h3 className="text-xl font-semibold">{activeStep.title}</h3>
            <p className="mt-2 leading-8" style={{ color: 'var(--ink-soft)' }}>
              {activeStep.text}
            </p>
          </div>
        </section>

        <section className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="panel p-6">
            <h2 className="display text-3xl">Specialties</h2>
            <ul className="mt-4 grid gap-2">
              {advisory.specialties.map((item) => (
                <li key={item} className="text-sm leading-7" style={{ color: 'var(--ink-soft)' }}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="panel p-6">
            <h2 className="display text-3xl">Key clients</h2>
            <ul className="mt-4 grid gap-3">
              {advisory.clients.map((item) => (
                <li key={item} className="border-b pb-3 text-sm" style={{ borderColor: 'var(--line)' }}>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm leading-7" style={{ color: 'var(--muted)' }}>
              PeopleAxis Advisory is an independent HR advisory practice based in Surat, Gujarat. Founder
              since August 2019.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a className="btn btn-ghost" href={identity.peopleAxisLinkedin} target="_blank" rel="noreferrer">
                PeopleAxis LinkedIn
              </a>
              <a className="btn btn-ghost" href={identity.peopleAxisSite} target="_blank" rel="noreferrer">
                Practice site
              </a>
              <HashLink className="btn btn-primary" to="/contact">
                Contact the practice
              </HashLink>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
