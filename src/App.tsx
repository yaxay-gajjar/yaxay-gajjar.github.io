import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { PrintResume } from './components/PrintResume'
import { AppProviders } from './context/AppProviders'
import { useHashRoute } from './hooks/useHashRoute'
import { AdvisoryPage } from './pages/AdvisoryPage'
import { CareerPage } from './pages/CareerPage'
import { ContactPage } from './pages/ContactPage'
import { OverviewPage } from './pages/OverviewPage'
import { SystemsPage } from './pages/SystemsPage'

function PageSwitch() {
  const route = useHashRoute()
  const reduce = useReducedMotion()

  const page =
    route === '/systems' ? (
      <SystemsPage />
    ) : route === '/career' ? (
      <CareerPage />
    ) : route === '/advisory' ? (
      <AdvisoryPage />
    ) : route === '/contact' ? (
      <ContactPage />
    ) : (
      <OverviewPage />
    )

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header route={route} />
      <AnimatePresence mode="wait">
        <motion.main
          id="main"
          key={route}
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -10 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        >
          {page}
        </motion.main>
      </AnimatePresence>
      <Footer />
      <PrintResume />
    </>
  )
}

export default function App() {
  return (
    <AppProviders>
      <PageSwitch />
    </AppProviders>
  )
}
