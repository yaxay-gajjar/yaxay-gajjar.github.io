import { useMemo, useState } from 'react'
import {
  careerFilters,
  careerRoles,
  education,
  resumeHref,
  resumeName,
  type CareerFilter,
} from './data'
import { SectionName } from './section-name'

function ArrowIcon() {
  return (
    <svg className="arrow-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 19 19 5M5 5h14v14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function JourneySection() {
  const [filter, setFilter] = useState<CareerFilter>('all')
  const [openIds, setOpenIds] = useState<string[]>(() =>
    careerRoles.filter((role) => role.current).map((role) => role.id),
  )

  const visibleRoles = useMemo(
    () => careerRoles.filter((role) => filter === 'all' || role.filters.includes(filter)),
    [filter],
  )

  const toggleRole = (id: string) => {
    setOpenIds((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]))
  }

  return (
    <section className="section journey-section" id="journey">
      <div className="shell">
        <header className="section-head journey-head" data-reveal>
          <SectionName>JOURNEY</SectionName>
          <h2>Current roles, prior leadership, and education.</h2>
        </header>

        <div className="journey-filters" role="tablist" aria-label="Filter career roles" data-reveal>
          {careerFilters.map((item) => (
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

        <ol className="journey-rail">
          {visibleRoles.map((role) => {
            const open = openIds.includes(role.id)
            const panelId = `role-panel-${role.id}`
            return (
              <li
                key={role.id}
                className={`role-card${open ? ' is-open' : ''}${role.current ? ' is-current' : ''}`}
              >
                <span className="role-node" aria-hidden="true" />
                <button
                  type="button"
                  className="role-toggle"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => toggleRole(role.id)}
                >
                  <span className="role-period">{role.period}</span>
                  <span className="role-heading">
                    <strong>
                      {role.role} — {role.org}
                    </strong>
                    <span>{role.location}</span>
                  </span>
                  <span className="role-chevron" aria-hidden="true" />
                </button>
                <div className="role-panel" id={panelId} aria-hidden={!open} inert={!open ? true : undefined}>
                  <div className="role-panel-inner">
                    <p className="role-summary">{role.summary}</p>
                    <ul>
                      {role.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    <div className="role-tags">
                      {role.entities.map((entity) => (
                        <span key={entity} className="role-entity">
                          {entity}
                        </span>
                      ))}
                      {role.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </li>
            )
          })}
        </ol>

        <div className="journey-education" data-reveal>
          <h3>Education</h3>
          <ul className="education-grid">
            {education.map((item) => (
              <li key={item.credential}>
                <strong>{item.credential}</strong>
                <span>{item.school}</span>
              </li>
            ))}
          </ul>
        </div>

        <a className="btn btn-fill" href={resumeHref} download={resumeName}>
          Download PDF Resume
          <ArrowIcon />
        </a>
      </div>
    </section>
  )
}
