import { useEffect } from 'react'
import { PrintResume } from './components/PrintResume'
import { AppProviders } from './context/AppProviders'
import { useHashRoute } from './hooks/useHashRoute'
import { ProofFooter, ProofHeader } from './proof/ProofChrome'
import { ProofAbout, ProofContact, ProofHome, ProofResume, ProofWork } from './proof/ProofPages'
import { SiteApp } from './site/SiteApp'
import { StudioCase, StudioHome } from './studio/StudioApp'

function ProofApp({ page, id }: { page: string; id?: string }) {
  const view =
    page === 'work' ? (
      <ProofWork key={id ?? 'work'} workId={id} />
    ) : page === 'about' ? (
      <ProofAbout />
    ) : page === 'resume' ? (
      <ProofResume />
    ) : page === 'contact' ? (
      <ProofContact />
    ) : (
      <ProofHome />
    )

  return (
    <>
      <ProofHeader page={page} />
      <main id="main">{view}</main>
      <ProofFooter />
    </>
  )
}

function Shell() {
  const location = useHashRoute()

  useEffect(() => {
    document.documentElement.setAttribute('data-version', location.version)
    const titles = {
      site: 'Yaxay Gajjar — Group CHRO',
      proof: 'Yaxay Gajjar — Proof portfolio',
      studio: 'Yaxay Gajjar — Studio portfolio',
    }
    document.title = titles[location.version]
    const themeColor = document.querySelector('meta[name="theme-color"]')
    if (themeColor) {
      const dark = document.documentElement.getAttribute('data-theme') !== 'light'
      const color =
        location.version === 'studio' ? '#0b0c0d' : location.version === 'proof' ? '#070f1d' : dark ? '#141311' : '#f7f4ee'
      themeColor.setAttribute('content', color)
    }
  }, [location.version])

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      {location.version === 'proof' ? (
        <ProofApp page={location.page} id={location.id} />
      ) : location.version === 'studio' ? (
        location.page === 'case' && location.id ? (
          <StudioCase caseId={location.id} />
        ) : (
          <StudioHome page={location.page} />
        )
      ) : (
        <SiteApp page={location.page} id={location.id} />
      )}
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
