import { HashLink } from './HashLink'
import { identity, navItems } from '../data/content'

export function Footer() {
  return (
    <footer className="no-print border-t py-10" style={{ borderColor: 'var(--line)' }}>
      <div className="site-shell grid gap-8 md:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="display text-3xl">Yaxay Gajjar</p>
          <p className="mt-2 max-w-md text-sm leading-7" style={{ color: 'var(--muted)' }}>
            Group CHRO, HR systems architect, and founder of PeopleAxis Advisory. Surat, Gujarat.
          </p>
        </div>
        <nav className="grid gap-2" aria-label="Footer">
          {navItems.map((item) => (
            <HashLink key={item.href} to={item.href} className="text-sm no-underline" style={{ color: 'var(--ink-soft)' }}>
              {item.label}
            </HashLink>
          ))}
          <a href={identity.linkedin} className="text-sm no-underline" style={{ color: 'var(--ink-soft)' }} target="_blank" rel="noreferrer">
            LinkedIn profile
          </a>
        </nav>
      </div>
    </footer>
  )
}
