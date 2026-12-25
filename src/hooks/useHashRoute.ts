import { useEffect, useState } from 'react'
import { routes, type AppRoute } from '../data/content'

const aliases: Record<string, AppRoute> = {
  '': '/',
  '/': '/',
  overview: '/',
  '/overview': '/',
  systems: '/systems',
  '/systems': '/systems',
  experience: '/career',
  career: '/career',
  '/career': '/career',
  '/experience': '/career',
  advisory: '/advisory',
  '/advisory': '/advisory',
  contact: '/contact',
  '/contact': '/contact',
}

export function parseHash(hash: string): AppRoute {
  const raw = hash.replace(/^#/, '').trim()
  const path = raw.startsWith('/') ? raw : raw ? `/${raw}` : '/'
  if ((routes as readonly string[]).includes(path)) return path as AppRoute
  return aliases[raw] ?? aliases[path] ?? '/'
}

export function toHash(route: AppRoute) {
  return route === '/' ? '#/' : `#${route}`
}

export function useHashRoute() {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window === 'undefined' ? '/' : parseHash(window.location.hash),
  )

  useEffect(() => {
    const sync = () => {
      const next = parseHash(window.location.hash)
      const canonical = toHash(next)
      if (window.location.hash !== canonical && window.location.hash !== '') {
        window.history.replaceState(null, '', canonical)
      }
      setRoute(next)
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

  return route
}
