import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { CapabilityMatrix } from '../components/CapabilityMatrix'
import { Reveal } from '../components/Reveal'
import { systems } from '../data/content'

const detailTabs = ['Problem', 'Architecture', 'Real Impact'] as const

export function SystemsPage() {
  const [systemId, setSystemId] = useState(systems[0].id)
  const [stageId, setStageId] = useState(systems[0].stages[0].id)
  const [detail, setDetail] = useState<(typeof detailTabs)[number]>('Problem')
  const reduce = useReducedMotion()

  const system = useMemo(
    () => systems.find((item) => item.id === systemId) ?? systems[0],
    [systemId],
  )
  const stage = system.stages.find((item) => item.id === stageId) ?? system.stages[0]

  const selectSystem = (id: string) => {
    const next = systems.find((item) => item.id === id) ?? systems[0]
    setSystemId(next.id)
    setStageId(next.stages[0].id)
    setDetail('Problem')
  }

  const detailCopy =
    detail === 'Problem' ? system.problem : detail === 'Architecture' ? system.architecture : system.impact

  return (
    <div className="site-interactive pb-20 pt-10">
      <div className="site-shell">
        <Reveal>
          <p className="eyebrow">02 / Systems</p>
          <h1 className="display mt-3 text-[clamp(2.4rem,5vw,4.2rem)]">HR & AI Automation Systems</h1>
          <p className="mt-4 max-w-2xl leading-8" style={{ color: 'var(--ink-soft)' }}>
            Four operating systems built and governed across group HR, payroll, screening, and statutory
            architecture. Select a system, then walk the pipeline stage by stage.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {systems.map((item) => {
            const active = item.id === system.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectSystem(item.id)}
                className="panel min-h-[168px] p-4 text-left"
                style={{
                  borderColor: active ? 'var(--accent)' : 'var(--line)',
                  boxShadow: active ? 'var(--shadow)' : 'none',
                }}
                aria-pressed={active}
              >
                <div className="flex items-center justify-between text-xs">
                  <span style={{ color: 'var(--accent)' }}>{item.number}</span>
                  <span className="tracking-[0.14em] uppercase" style={{ color: 'var(--muted)' }}>
                    {item.org}
                  </span>
                </div>
                <h2 className="mt-3 text-lg font-semibold leading-6">{item.title}</h2>
                <p className="mt-3 text-sm" style={{ color: 'var(--muted)' }}>
                  {item.pipelineLabel}
                </p>
              </button>
            )
          })}
        </div>

        <div className="mt-8 panel p-5 md:p-6">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[10px] tracking-[0.18em] uppercase" style={{ color: 'var(--accent)' }}>
                Workflow · {system.pipelineLabel}
              </p>
              <h2 className="display mt-2 text-3xl">{system.title}</h2>
            </div>
            <p className="text-sm" style={{ color: 'var(--muted)' }}>
              Interactive · select a node
            </p>
          </div>

          <ol className="mt-6 grid gap-3 lg:grid-cols-4">
            {system.stages.map((item, index) => {
              const active = item.id === stage.id
              return (
                <li key={item.id} className="relative">
                  <button
                    type="button"
                    data-stage={item.id}
                    onClick={() => setStageId(item.id)}
                    className="h-full w-full border p-4 text-left"
                    style={{
                      borderColor: active ? 'var(--accent)' : 'var(--line)',
                      background: active ? 'var(--chip)' : 'transparent',
                    }}
                    aria-pressed={active}
                  >
                    <span className="text-[10px] tracking-[0.18em] uppercase" style={{ color: 'var(--accent)' }}>
                      Step {item.step}
                    </span>
                    <span className="mt-2 block font-semibold">{item.title}</span>
                    <span className="mt-1 block text-sm" style={{ color: 'var(--muted)' }}>
                      {item.summary}
                    </span>
                  </button>
                  {index < system.stages.length - 1 && (
                    <span
                      className="pointer-events-none absolute top-1/2 -right-2 hidden h-px w-4 lg:block"
                      style={{ background: 'var(--accent)' }}
                      aria-hidden
                    />
                  )}
                </li>
              )
            })}
          </ol>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${system.id}-${stage.id}`}
              data-testid="stage-detail"
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -6 }}
              className="mt-5 border p-4"
              style={{ borderColor: 'var(--line)' }}
            >
              <p className="text-[10px] tracking-[0.18em] uppercase" style={{ color: 'var(--muted)' }}>
                Selected stage
              </p>
              <h3 className="mt-2 text-xl font-semibold">{stage.title}</h3>
              <p className="mt-2 leading-7" style={{ color: 'var(--ink-soft)' }}>
                {stage.detail}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="panel p-5">
            <p className="text-[10px] tracking-[0.18em] uppercase" style={{ color: 'var(--accent)' }}>
              System notes
            </p>
            <ul className="mt-4 grid gap-2">
              {system.bullets.map((bullet) => (
                <li key={bullet} className="text-sm leading-7" style={{ color: 'var(--ink-soft)' }}>
                  {bullet}
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              {system.tags.map((tag) => (
                <span
                  key={tag}
                  className="border px-2 py-1 text-xs"
                  style={{ borderColor: 'var(--line)', color: 'var(--muted)' }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="panel p-5">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="System detail">
              {detailTabs.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={detail === tab}
                  onClick={() => setDetail(tab)}
                  className="min-h-11 border px-3 text-sm"
                  style={{
                    borderColor: detail === tab ? 'var(--ink)' : 'var(--line)',
                    background: detail === tab ? 'var(--ink)' : 'transparent',
                    color: detail === tab ? 'var(--bg)' : 'var(--ink)',
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.p
                key={`${system.id}-${detail}`}
                initial={reduce ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0 }}
                className="mt-5 leading-8"
                style={{ color: 'var(--ink-soft)' }}
              >
                {detailCopy}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-16">
          <CapabilityMatrix />
        </div>
      </div>
    </div>
  )
}
