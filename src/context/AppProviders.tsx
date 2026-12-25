import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { ProfileMode, ThemeMode } from '../data/content'

type AppContextValue = {
  theme: ThemeMode
  mode: ProfileMode
  toggleTheme: () => void
  setMode: (mode: ProfileMode) => void
}

const AppContext = createContext<AppContextValue | null>(null)

function readTheme(): ThemeMode {
  try {
    return localStorage.getItem('yg-theme') === 'light' ? 'light' : 'dark'
  } catch {
    return 'dark'
  }
}

function readMode(): ProfileMode {
  try {
    return localStorage.getItem('yg-mode') === 'advisory' ? 'advisory' : 'chro'
  } catch {
    return 'chro'
  }
}

export function AppProviders({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>(readTheme)
  const [mode, setModeState] = useState<ProfileMode>(readMode)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    document.documentElement.style.colorScheme = theme
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta && document.documentElement.getAttribute('data-version') === 'proof') {
      meta.setAttribute('content', theme === 'dark' ? '#070f1d' : '#f4f7fb')
    }
    try {
      localStorage.setItem('yg-theme', theme)
    } catch {
      /* ignore quota / private mode */
    }
  }, [theme])

  useEffect(() => {
    try {
      localStorage.setItem('yg-mode', mode)
    } catch {
      /* ignore */
    }
  }, [mode])

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === 'light' ? 'dark' : 'light'))
  }, [])

  const setMode = useCallback((next: ProfileMode) => {
    setModeState(next)
  }, [])

  const value = useMemo(
    () => ({ theme, mode, toggleTheme, setMode }),
    [theme, mode, toggleTheme, setMode],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useAppState() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useAppState must be used within AppProviders')
  return ctx
}
