import { useMemo, useState } from 'react'
import { capabilities, pillarFilters, type PillarFilter } from './data'
import { SectionName } from './section-name'

export function PillarsSection() {
  const [filter, setFilter] = useState<PillarFilter>('all')
  const visibleCount = useMemo(
    () => capabilities.filter((item) => filter === 'all' || item.category === filter).length,
    [filter],
  )

  return (
    <section className="section" id="capabilities">
      <div className="shell">
        <header className="section-head" data-reveal>
          <SectionName>CHRO PILLARS</SectionName>
          <h2>Sixteen operating pillars behind a multi-entity HR function.</h2>
        </header>
        <div className="pillar-filters" role="tablist" aria-label="Filter CHRO pillars" data-reveal>
          {pillarFilters.map((item) => (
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
          Showing {visibleCount} of {capabilities.length} pillars
        </p>
        <div className="capability-grid">
          {capabilities.map((item) => {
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
