import { useEffect, useState } from 'react'

export type Version = 'site' | 'proof' | 'studio'

export type AppLocation = {
  version: Version
  page: string
  id?: string
}

const sitePages = new Set(['home', 'work', 'about', 'resume', 'contact', 'case'])
const proofPages = new Set(['home', 'work', 'about', 'resume', 'contact'])
const studioPages = new Set(['home', 'work', 'about', 'process', 'contact', 'case'])

export function parseHash(hash: string): AppLocation {
  const raw = hash.replace(/^#/, '').trim()
  const path = raw.replace(/^\//, '')
  const parts = path.split('/').filter(Boolean)

  if (parts[0] === 'proof') {
    const page = parts[1] && proofPages.has(parts[1]) ? parts[1] : 'home'
    return { version: 'proof', page, id: parts[2] }
  }

  if (parts[0] === 'studio') {
    if (parts[1] === 'case' && parts[2]) {
      return { version: 'studio', page: 'case', id: parts[2] }
    }
    const page = parts[1] && studioPages.has(parts[1]) ? parts[1] : 'home'
    return { version: 'studio', page }
  }

  if (parts[0] === 'work' && parts[1]) {
    return { version: 'site', page: 'case', id: parts[1] }
  }
  if (parts[0] === 'work' || parts[0] === 'systems') return { version: 'site', page: 'work' }
  if (parts[0] === 'about') return { version: 'site', page: 'about' }
  if (parts[0] === 'resume' || parts[0] === 'career') return { version: 'site', page: 'resume' }
  if (parts[0] === 'contact') return { version: 'site', page: 'contact' }
  if (parts[0] && sitePages.has(parts[0]) && parts[0] !== 'home') {
    return { version: 'site', page: parts[0] }
  }

  return { version: 'site', page: 'home' }
}

export function toHash(path: string) {
  if (!path || path === '/') return '#/'
  return path.startsWith('#') ? path : `#${path.startsWith('/') ? path : `/${path}`}`
}

export function useHashRoute() {
  const [location, setLocation] = useState<AppLocation>(() =>
    typeof window === 'undefined' ? { version: 'site', page: 'home' } : parseHash(window.location.hash),
  )

  useEffect(() => {
    const sync = () => {
      const next = parseHash(window.location.hash)
      setLocation(next)
      if (next.version !== 'studio' || next.page === 'case' || next.page === 'home') {
        window.scrollTo({ top: 0, behavior: 'auto' })
      }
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
