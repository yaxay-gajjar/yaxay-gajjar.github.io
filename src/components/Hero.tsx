import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Download, MapPin } from 'lucide-react'
import { useAppState } from '../context/AppProviders'
import { identity, modeCopy, portraitSrc } from '../data/content'
import { HashLink } from './HashLink'
import { ModeSwitcher } from './ModeSwitcher'

export function Hero() {
  const { mode } = useAppState()
  const copy = modeCopy[mode]
  const reduce = useReducedMotion()

  return (
    <section className="site-interactive pt-10 pb-8 md:pt-14">
      <div className="site-shell hero-grid">
        <div className="hero-left">
        <div className="hero-name">
          <AnimatePresence mode="wait">
            <motion.div
              key={mode}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
            >
              <p className="eyebrow">{copy.eyebrow}</p>
              <h1 className="display mt-5 text-[clamp(3.4rem,9vw,6.4rem)]">
                Yaxay
                <span className="block italic font-medium">Gajjar</span>
              </h1>
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm" style={{ color: 'var(--ink-soft)' }}>
                <span>Group CHRO · AtomSource Industries</span>
                <span>HR Manager · Heaven Green Energy Ltd</span>
                <span>Founder · PeopleAxis Advisory</span>
              </div>
              <p className="mt-3 inline-flex items-center gap-2 text-sm" style={{ color: 'var(--muted)' }}>
                <MapPin size={14} />
                {identity.location}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="hero-lede">
          <AnimatePresence mode="wait">
            <motion.p
              key={mode}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0 }}
              className="max-w-xl text-[17px] leading-8"
              style={{ color: 'var(--ink-soft)' }}
            >
              {copy.lede}
            </motion.p>
          </AnimatePresence>

          <div className="mt-8 hidden max-w-md md:block">
            <ModeSwitcher layoutId="mode-pill-hero" />
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <HashLink className="btn btn-primary" to={mode === 'chro' ? '/systems' : '/advisory'}>
              {copy.primaryCta}
              <ArrowRight size={16} />
            </HashLink>
            <button className="btn btn-ghost" type="button" onClick={() => window.print()}>
              <Download size={16} />
              Print Executive Profile
            </button>
          </div>
        </div>
        </div>

        <aside className="hero-portrait">
          <figure className="portrait-frame portrait-corners mx-auto m-0 w-full max-w-[420px] lg:max-w-none">
            <div
              className="mb-3 flex items-center justify-between text-[10px] tracking-[0.2em] uppercase"
              style={{ color: 'var(--muted)' }}
            >
              <span>Portrait</span>
              <span>Fig. 01</span>
            </div>
            <img
              className="portrait-photo"
              src={portraitSrc}
              alt="Yaxay Gajjar, Group CHRO and Founder of PeopleAxis Advisory"
              width={800}
              height={800}
            />
            <figcaption className="mt-3 flex items-center justify-between text-xs" style={{ color: 'var(--muted)' }}>
              <span className="tracking-[0.16em] uppercase">LinkedIn portrait</span>
              <span style={{ color: 'var(--accent)' }}>Yaxay Gajjar</span>
            </figcaption>
          </figure>
        </aside>

        <div className="panel hero-index p-5">
          <p className="text-[10px] tracking-[0.2em] uppercase" style={{ color: 'var(--accent)' }}>
            Profile index
          </p>
          <dl className="mt-4 grid gap-4">
            <div>
              <dt className="text-[10px] tracking-[0.18em] uppercase" style={{ color: 'var(--muted)' }}>
                Group
              </dt>
              <dd className="m-0 mt-1 text-sm">AtomSource Industries · five operating verticals</dd>
            </div>
            <div>
              <dt className="text-[10px] tracking-[0.18em] uppercase" style={{ color: 'var(--muted)' }}>
                Operations
              </dt>
              <dd className="m-0 mt-1 text-sm">Heaven Green Energy Ltd & Qbits Energy · payroll and ERP governance</dd>
            </div>
            <div>
              <dt className="text-[10px] tracking-[0.18em] uppercase" style={{ color: 'var(--muted)' }}>
                Advisory
              </dt>
              <dd className="m-0 mt-1 text-sm">PeopleAxis Advisory · independent HR practice, Surat</dd>
            </div>
            <div>
              <dt className="text-[10px] tracking-[0.18em] uppercase" style={{ color: 'var(--muted)' }}>
                Base
              </dt>
              <dd className="m-0 mt-1 text-sm">Surat, Gujarat · statutory work across Gujarat & Maharashtra</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
