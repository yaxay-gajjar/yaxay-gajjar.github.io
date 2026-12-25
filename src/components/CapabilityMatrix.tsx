import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useMemo, useState } from 'react'
import {
  capabilities,
  capabilityTabs,
  type CapabilityCategory,
} from '../data/content'

export function CapabilityMatrix() {
  const [tab, setTab] = useState<(typeof capabilityTabs)[number]>('All')
  const reduce = useReducedMotion()

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: capabilities.length }
    for (const item of capabilities) {
      map[item.category] = (map[item.category] ?? 0) + 1
    }
    return map
  }, [])

  const visible = capabilities.filter((item) => tab === 'All' || item.category === tab)

  return (
    <section className="site-interactive">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow">Capability matrix</p>
          <h2 className="display mt-3 text-[clamp(2rem,4vw,3.2rem)]">Working HR & technology range</h2>
        </div>
        <p className="max-w-md text-sm leading-7" style={{ color: 'var(--muted)' }}>
          Filter the verified practice areas. Counts update with the selected tab.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Capability filters">
        {capabilityTabs.map((item) => {
          const active = tab === item
          return (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item)}
              className="relative min-h-11 border px-3 text-sm"
              style={{
                borderColor: active ? 'var(--ink)' : 'var(--line)',
                color: active ? 'var(--bg)' : 'var(--ink)',
                background: active ? 'var(--ink)' : 'transparent',
              }}
            >
              {item}
              <span className="ml-2 text-xs" style={{ color: active ? 'var(--bg)' : 'var(--accent)' }}>
                {counts[item] ?? 0}
              </span>
              {active && !reduce && (
                <motion.span
                  layoutId="capability-tab"
                  className="absolute inset-x-2 -bottom-px h-px"
                  style={{ background: 'var(--accent)' }}
                />
              )}
            </button>
          )
        })}
      </div>

      <motion.div layout className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((item) => (
            <motion.article
              layout
              key={item.name}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              className="panel p-4"
            >
              <p className="text-[10px] tracking-[0.16em] uppercase" style={{ color: 'var(--accent)' }}>
                {item.category as CapabilityCategory}
              </p>
              <h3 className="mt-2 text-base font-semibold">{item.name}</h3>
              <p className="mt-1 text-sm" style={{ color: 'var(--muted)' }}>
                {item.note}
              </p>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
