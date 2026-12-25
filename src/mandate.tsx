import { useMemo, useState } from 'react'
import { boardroomMandates, mandateFilters, type MandateFilter } from './data'
import { SectionName } from './section-name'

export function MandateSection() {
  const [filter, setFilter] = useState<MandateFilter>('all')
  const visibleCount = useMemo(
    () => boardroomMandates.filter((item) => filter === 'all' || item.category === filter).length,
    [filter],
  )

  return (
    <section className="section" id="mandate">
      <div className="shell">
        <header className="section-head" data-reveal>
          <SectionName>BOARDROOM MANDATE</SectionName>
          <h2>Sixteen mandates Yaxay leads with CEOs and promoters.</h2>
        </header>
        <div className="pillar-filters" role="tablist" aria-label="Filter boardroom mandates" data-reveal>
          {mandateFilters.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={filter === item.id}
              className={filter === item.id ? 'is-active' : undefined}
              onClick={() => setFilter(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <p className="pillar-count" aria-live="polite">
          Showing {visibleCount} of {boardroomMandates.length} mandates
        </p>
        <div className="capability-grid mandate-showcase">
          {boardroomMandates.map((item) => {
            const hidden = filter !== 'all' && item.category !== filter
            return (
              <article
                key={item.number}
                className={hidden ? 'is-filtered-out' : undefined}
                hidden={hidden}
                data-reveal
                data-light
              >
                <div className="pillar-visual">
                  <img src={item.image} alt={item.imageAlt} width={1400} height={788} loading="lazy" />
                </div>
                <span>{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
