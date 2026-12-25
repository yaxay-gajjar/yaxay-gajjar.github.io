import { Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useAppState } from '../context/AppProviders'
import { navItems, type AppRoute } from '../data/content'
import { HashLink } from './HashLink'
import { ModeSwitcher } from './ModeSwitcher'

export function Header({ route }: { route: AppRoute }) {
  const { theme, toggleTheme } = useAppState()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const close = () => setOpen(false)
    window.addEventListener('hashchange', close)
    return () => window.removeEventListener('hashchange', close)
  }, [])

  return (
    <header
      className="no-print sticky top-0 z-50 border-b backdrop-blur-md"
      style={{ background: 'var(--header)', borderColor: 'var(--line)' }}
    >
      <div className="site-shell flex items-center justify-between gap-3 py-3">
        <HashLink to="/" className="flex min-w-0 items-center gap-3 no-underline" style={{ color: 'var(--ink)' }}>
          <span
            className="grid h-10 w-10 shrink-0 place-items-center border text-sm"
            style={{ borderColor: 'var(--line-strong)', fontFamily: 'var(--font-serif)' }}
          >
            YG
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold">Yaxay Gajjar</span>
            <span className="block text-[10px] tracking-[0.18em] uppercase" style={{ color: 'var(--muted)' }}>
              Executive Portfolio
            </span>
          </span>
        </HashLink>

        <div className="hidden items-center gap-3 lg:flex">
          <ModeSwitcher layoutId="mode-pill-header" />
          <button
            type="button"
            onClick={toggleTheme}
            className="grid h-10 w-10 shrink-0 place-items-center border"
            style={{ borderColor: 'var(--line-strong)', color: 'var(--ink)' }}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          </button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            className="grid h-10 w-10 place-items-center border"
            style={{ borderColor: 'var(--line-strong)', color: 'var(--ink)' }}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          </button>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center border"
            style={{ borderColor: 'var(--line-strong)', color: 'var(--ink)' }}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <div className="site-shell hidden border-t py-2 lg:block" style={{ borderColor: 'var(--line)' }}>
        <nav className="flex items-center gap-6" aria-label="Primary">
          {navItems.map((item) => {
            const active = route === item.href
            return (
              <HashLink
                key={item.href}
                to={item.href}
                className="relative shrink-0 whitespace-nowrap py-1 text-sm no-underline"
                style={{ color: active ? 'var(--ink)' : 'var(--ink-soft)' }}
                aria-current={active ? 'page' : undefined}
              >
                <span className="mr-2 text-[10px] tracking-[0.16em]" style={{ color: 'var(--accent)' }}>
                  {item.short}
                </span>
                {item.label}
                {active && (
                  <span
                    className="absolute -bottom-2 left-0 h-px w-full"
                    style={{ background: 'var(--accent)' }}
                  />
                )}
              </HashLink>
            )
          })}
        </nav>
      </div>

      <div className="site-shell pb-3 lg:hidden">
        <ModeSwitcher compact layoutId="mode-pill-mobile" />
      </div>

      {open && (
        <div
          id="mobile-nav"
          className="border-t lg:hidden"
          style={{ borderColor: 'var(--line)', background: 'var(--bg)' }}
        >
          <nav className="site-shell flex flex-col py-3" aria-label="Mobile">
            {navItems.map((item) => (
              <HashLink
                key={item.href}
                to={item.href}
                className="min-h-12 border-b py-3 text-base no-underline"
                style={{
                  borderColor: 'var(--line)',
                  color: route === item.href ? 'var(--accent)' : 'var(--ink)',
                }}
                onClick={() => setOpen(false)}
              >
                <span className="mr-3 text-xs tracking-[0.16em]" style={{ color: 'var(--muted)' }}>
                  {item.short}
                </span>
                {item.label}
              </HashLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
