import { useState } from 'react'
import { Reveal } from '../components/Reveal'
import { career, education } from '../data/content'

export function CareerPage() {
  const [open, setOpen] = useState(career[0].org + career[0].role)

  return (
    <div className="site-interactive pb-20 pt-10">
      <div className="site-shell">
        <Reveal>
          <p className="eyebrow">03 / Career</p>
          <h1 className="display mt-3 text-[clamp(2.4rem,5vw,4.2rem)]">Career & Education</h1>
          <p className="mt-4 max-w-2xl leading-8" style={{ color: 'var(--ink-soft)' }}>
            Verified trajectory from technical customer care into HR leadership, group CHRO work, and an
            independent advisory practice. Open a role to read the record.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <ol className="relative grid gap-4 border-l pl-6" style={{ borderColor: 'var(--line)' }}>
            {career.map((item) => {
              const id = item.org + item.role
              const expanded = open === id
              return (
                <li key={id} className="relative">
                  <span
                    className="absolute top-5 -left-[31px] h-2.5 w-2.5 rounded-full"
                    style={{ background: expanded ? 'var(--accent)' : 'var(--ink)' }}
                  />
                  <button
                    type="button"
                    className="panel w-full p-5 text-left"
                    onClick={() => setOpen(expanded ? '' : id)}
                    aria-expanded={expanded}
                  >
                    <p className="text-xs tracking-[0.14em] uppercase" style={{ color: 'var(--accent)' }}>
                      {item.period}
                    </p>
                    <h2 className="mt-2 text-xl font-semibold">{item.role}</h2>
                    <p className="mt-1 text-sm" style={{ color: 'var(--ink-soft)' }}>
                      {item.org}
                    </p>
                    <p className="text-sm" style={{ color: 'var(--muted)' }}>
                      {item.location}
                    </p>
                    {expanded && (
                      <ul className="mt-4 grid gap-2">
                        {item.points.map((point) => (
                          <li key={point} className="text-sm leading-7" style={{ color: 'var(--ink-soft)' }}>
                            {point}
                          </li>
                        ))}
                      </ul>
                    )}
                  </button>
                </li>
              )
            })}
          </ol>

          <Reveal>
            <div className="panel p-6 lg:sticky lg:top-28">
              <p className="text-[10px] tracking-[0.18em] uppercase" style={{ color: 'var(--accent)' }}>
                Education
              </p>
              <div className="mt-5 grid gap-5">
                {education.map((item) => (
                  <article key={item.school} className="border-t pt-4" style={{ borderColor: 'var(--line)' }}>
                    <h2 className="text-lg font-semibold">{item.school}</h2>
                    <p className="mt-1 text-sm leading-7" style={{ color: 'var(--ink-soft)' }}>
                      {item.credential}
                    </p>
                    <p className="text-sm" style={{ color: 'var(--muted)' }}>
                      {item.period}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  )
}
