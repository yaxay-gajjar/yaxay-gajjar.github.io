import { useEffect } from 'react'
import { PrintResume } from './components/PrintResume'
import { AppProviders } from './context/AppProviders'
import { systems } from './data/content'
import { useHashRoute } from './hooks/useHashRoute'
import { SiteApp } from './site/SiteApp'

const titles: Record<string, string> = {
  home: 'Yaxay Gajjar — Group CHRO',
  work: 'Work — Yaxay Gajjar',
  advisory: 'Advisory — Yaxay Gajjar',
  about: 'About — Yaxay Gajjar',
  resume: 'Resume — Yaxay Gajjar',
  contact: 'Contact — Yaxay Gajjar',
}

function Shell() {
  const location = useHashRoute()

  useEffect(() => {
    document.documentElement.setAttribute('data-version', 'site')
    if (location.page === 'case') {
      const system = systems.find((item) => item.id === location.id)
      document.title = system ? `${system.title} — Yaxay Gajjar` : 'Yaxay Gajjar — Group CHRO'
    } else {
      document.title = titles[location.page] ?? titles.home
    }
    const themeColor = document.querySelector('meta[name="theme-color"]')
    if (themeColor) {
      const dark = document.documentElement.getAttribute('data-theme') !== 'light'
      themeColor.setAttribute('content', dark ? '#141311' : '#f7f4ee')
    }
  }, [location.page, location.id])

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteApp page={location.page} id={location.id} />
      <PrintResume />
    </>
  )
}

export default function App() {
  return (
    <AppProviders>
      <Shell />
    </AppProviders>
  )
}
