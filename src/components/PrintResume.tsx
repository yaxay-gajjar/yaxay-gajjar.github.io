import { about, advisory, career, education, identity, systems } from '../data/content'

export function PrintResume() {
  return (
    <article className="print-only print-sheet">
      <header>
        <p>Executive Profile</p>
        <h1 className="print-only">{identity.legalName}</h1>
        <p>
          Group CHRO, AtomSource Industries · Founder, PeopleAxis Advisory · {identity.location}
        </p>
        <p>
          {identity.emails.chro} · {identity.emails.advisory} · {identity.phones.map((p) => p.display).join(' · ')}
        </p>
        <p>{identity.linkedin}</p>
      </header>

      <section>
        <h2>Summary</h2>
        <p>{about.summary}</p>
        <p>{about.specialism}</p>
        <ul>
          {about.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2>HR & AI systems</h2>
        {systems.map((system) => (
          <div key={system.id}>
            <h3>
              {system.title} — {system.org}
            </h3>
            <p>{system.architecture}</p>
          </div>
        ))}
      </section>

      <section>
        <h2>Experience</h2>
        {career.map((item) => (
          <div key={item.role + item.org}>
            <h3>
              {item.role}, {item.org}
            </h3>
            <p>
              {item.period} · {item.location}
            </p>
            <ul>
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section>
        <h2>PeopleAxis Advisory</h2>
        <p>{advisory.tagline}</p>
        <p>{advisory.overview}</p>
      </section>

      <section>
        <h2>Education</h2>
        {education.map((item) => (
          <p key={item.school}>
            {item.school} — {item.credential} ({item.period})
          </p>
        ))}
      </section>
    </article>
  )
}
