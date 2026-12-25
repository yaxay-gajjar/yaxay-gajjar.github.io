import { Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { HashLink } from '../components/HashLink'
import { useAppState } from '../context/AppProviders'
import { identity, proofNav } from '../data/content'

export function ProofHeader({ page }: { page: string }) {
  const { theme, toggleTheme } = useAppState()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const close = () => setOpen(false)
    window.addEventListener('hashchange', close)
    return () => window.removeEventListener('hashchange', close)
  }, [])

  return (
    <header className="proof-header no-print">
      <div className="proof-shell proof-header-row">
        <HashLink to="/proof" className="proof-brand">
          <span className="proof-mark">YG</span>
          Yaxay Gajjar
        </HashLink>
        <nav className="proof-nav" aria-label="Proof">
          {proofNav.map((item) => (
            <HashLink
              key={item.href}
              to={item.href}
              aria-current={page === item.href.split('/')[2] ? 'page' : undefined}
            >
              {item.label}
            </HashLink>
          ))}
        </nav>
        <div className="proof-actions">
          <HashLink to="/" className="proof-btn proof-btn-ghost" style={{ minHeight: 40, padding: '0 12px', fontSize: 13 }}>
            Versions
          </HashLink>
          <button
            type="button"
            className="proof-icon-btn"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          </button>
          <HashLink to="/proof/contact" className="proof-btn proof-btn-primary proof-cta-desktop">
            Get in touch
          </HashLink>
          <button
            type="button"
            className="proof-menu-btn"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      <div className={`proof-mobile-nav ${open ? 'open' : ''}`}>
        <nav className="proof-shell" aria-label="Proof mobile">
          {proofNav.map((item) => (
            <HashLink key={item.href} to={item.href}>
              {item.label}
            </HashLink>
          ))}
          <HashLink to="/studio">Open Studio version</HashLink>
        </nav>
      </div>
    </header>
  )
}

export function ProofFooter() {
  return (
    <footer className="proof-footer no-print">
      <div className="proof-shell">
        <p style={{ margin: 0, color: 'var(--ink)', fontWeight: 700 }}>Yaxay Gajjar</p>
        <p>Group CHRO, AtomSource Industries · Founder, PeopleAxis Advisory · {identity.location}</p>
        <p>
          <HashLink to="/studio" style={{ color: 'var(--accent)' }}>
            Switch to Studio version
          </HashLink>
        </p>
      </div>
    </footer>
  )
}
