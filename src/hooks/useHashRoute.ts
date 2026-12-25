import { useEffect, useState } from 'react'

export type AppLocation = {
  page: string
  id?: string
}

const aliases: Record<string, string> = {
  work: '/portfolio',
  systems: '/portfolio',
  resume: '/journey',
  career: '/journey',
  advisory: '/about',
}

function knownLocation(parts: string[]): AppLocation | null {
  if (parts.length === 0) return { page: 'home' }
  if ((parts[0] === 'portfolio' || parts[0] === 'work') && parts[1] && parts.length === 2) {
    return { page: 'case', id: parts[1] }
  }
  if ((parts[0] === 'portfolio' || parts[0] === 'work' || parts[0] === 'systems') && parts.length === 1) {
    return { page: 'portfolio' }
  }
  if (parts[0] === 'about' && parts.length === 1) return { page: 'about' }
  if ((parts[0] === 'journey' || parts[0] === 'resume' || parts[0] === 'career') && parts.length === 1) {
    return { page: 'journey' }
  }
  if (parts[0] === 'contact' && parts.length === 1) return { page: 'contact' }
  if (parts[0] === 'advisory' && parts.length === 1) return { page: 'about' }
  return null
}

function canonicalHash(hash: string) {
  const raw = hash.replace(/^#/, '').trim()
  const path = raw.replace(/^\//, '')
  const parts = path.split('/').filter(Boolean)
  if (parts[0] === 'work' && parts[1]) return `#/portfolio/${parts[1]}`
  if (parts[0] && aliases[parts[0]] && parts.length === 1) return `#${aliases[parts[0]]}`
  return null
}

export function parseHash(hash: string): AppLocation {
  const raw = hash.replace(/^#/, '').trim()
  const path = raw.replace(/^\//, '')
  const parts = path.split('/').filter(Boolean)
  return knownLocation(parts) ?? { page: 'home' }
}

export function isKnownHash(hash: string) {
  const raw = hash.replace(/^#/, '').trim()
  const path = raw.replace(/^\//, '')
  const parts = path.split('/').filter(Boolean)
  return knownLocation(parts) !== null
}

export function toHash(path: string) {
  if (!path || path === '/') return '#/'
  return path.startsWith('#') ? path : `#${path.startsWith('/') ? path : `/${path}`}`
}

export function useHashRoute() {
  const [location, setLocation] = useState<AppLocation>(() =>
    typeof window === 'undefined' ? { page: 'home' } : parseHash(window.location.hash),
  )

  useEffect(() => {
    const sync = () => {
      const canonical = window.location.hash ? canonicalHash(window.location.hash) : null
      if (canonical) {
        window.history.replaceState(null, '', canonical)
      } else if (window.location.hash && !isKnownHash(window.location.hash)) {
        window.history.replaceState(null, '', '#/')
      }
      setLocation(parseHash(window.location.hash))
      window.scrollTo({ top: 0, behavior: 'auto' })
    }

    if (!window.location.hash) {
      window.history.replaceState(null, '', '#/')
    } else {
      sync()
    }

    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  return location
}
