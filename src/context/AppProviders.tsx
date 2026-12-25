import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { ThemeMode } from '../data/content'

type AppContextValue = {
  theme: ThemeMode
  toggleTheme: () => void
}

const AppContext = createContext<AppContextValue | null>(null)

function readTheme(): ThemeMode {
  try {
    return localStorage.getItem('yg-theme') === 'light' ? 'light' : 'dark'
  } catch {
    return 'dark'
  }
}

export function AppProviders({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>(readTheme)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    document.documentElement.style.colorScheme = theme
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#141311' : '#f7f4ee')
    }
    try {
      localStorage.setItem('yg-theme', theme)
    } catch {
      /* ignore quota / private mode */
    }
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === 'light' ? 'dark' : 'light'))
  }, [])

  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme])

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useAppState() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useAppState must be used within AppProviders')
  return ctx
}
