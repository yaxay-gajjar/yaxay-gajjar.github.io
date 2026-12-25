import { ArrowRight } from 'lucide-react'
import { Hero } from '../components/Hero'
import { HashLink } from '../components/HashLink'
import { Reveal } from '../components/Reveal'
import { useAppState } from '../context/AppProviders'
import { about, identity, modeCopy, practiceNote, systems } from '../data/content'

export function OverviewPage() {
  const { mode } = useAppState()
  const copy = modeCopy[mode]

  return (
    <>
      <Hero />

      <section className="site-interactive pb-16">
        <div className="site-shell grid gap-4 md:grid-cols-3">
          {[
            { label: 'Experience', value: identity.experience, note: 'End-to-end HR operations' },
            { label: 'Hiring', value: '30%', note: 'Time-to-hire reduction on record' },
            { label: 'Compliance', value: 'Zero misses', note: 'PF, ESIC, and labour-law audits' },
          ].map((item) => (
            <Reveal key={item.label}>
              <div className="panel p-5">
                <p className="text-[10px] tracking-[0.18em] uppercase" style={{ color: 'var(--muted)' }}>
                  {item.label}
                </p>
                <p className="display mt-2 text-4xl">{item.value}</p>
                <p className="mt-2 text-sm" style={{ color: 'var(--ink-soft)' }}>
                  {item.note}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="site-interactive pb-16">
        <div className="site-shell grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <p className="eyebrow">About</p>
            <h2 className="display mt-3 text-[clamp(2rem,4vw,3.2rem)]">{copy.headline}</h2>
            <p className="mt-5 text-[17px] leading-8" style={{ color: 'var(--ink-soft)' }}>
              {about.summary}
            </p>
            <p className="mt-4 leading-8" style={{ color: 'var(--ink-soft)' }}>
              {about.specialism}
            </p>
            <ul className="mt-6 grid gap-3">
              {about.highlights.map((item) => (
                <li key={item} className="border-l pl-4 text-sm leading-7" style={{ borderColor: 'var(--accent)' }}>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="panel p-6">
              <p className="text-[10px] tracking-[0.18em] uppercase" style={{ color: 'var(--accent)' }}>
                {mode === 'chro' ? 'Current CHRO focus' : 'Advisory focus'}
              </p>
              <ul className="mt-4 grid gap-3">
                {copy.focus.map((item) => (
                  <li key={item} className="text-sm leading-7" style={{ color: 'var(--ink-soft)' }}>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 grid gap-3">
                {copy.engagements.map((item) => (
                  <div key={item.title} className="border-t pt-3" style={{ borderColor: 'var(--line)' }}>
                    <p className="font-medium">{item.title}</p>
                    <p className="text-sm" style={{ color: 'var(--muted)' }}>
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="site-interactive pb-16">
        <div className="site-shell">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">Selected systems</p>
              <h2 className="display mt-3 text-[clamp(2rem,4vw,3.2rem)]">Interactive HR & AI Automation Systems</h2>
            </div>
            <HashLink to="/systems" className="btn btn-ghost">
              Open the systems page
              <ArrowRight size={16} />
            </HashLink>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {systems.map((system) => (
              <Reveal key={system.id}>
                <HashLink to="/systems" className="panel block p-5 no-underline" style={{ color: 'var(--ink)' }}>
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-sm" style={{ color: 'var(--accent)' }}>
                      {system.number}
                    </span>
                    <span className="text-[10px] tracking-[0.16em] uppercase" style={{ color: 'var(--muted)' }}>
                      {system.org}
                    </span>
                  </div>
                  <h3 className="display mt-3 text-3xl">{system.title}</h3>
                  <p className="mt-3 text-sm leading-7" style={{ color: 'var(--ink-soft)' }}>
                    {system.bullets[0]}
                  </p>
                </HashLink>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="site-interactive pb-20">
        <div className="site-shell panel p-6 md:p-8">
          <p className="eyebrow">Practice note</p>
          <h2 className="display mt-3 text-4xl">{practiceNote.title}</h2>
          <p className="mt-4 max-w-3xl leading-8" style={{ color: 'var(--ink-soft)' }}>
            {practiceNote.body}
          </p>
          <p className="mt-4 text-sm" style={{ color: 'var(--muted)' }}>
            {practiceNote.source}
          </p>
        </div>
      </section>
    </>
  )
}
