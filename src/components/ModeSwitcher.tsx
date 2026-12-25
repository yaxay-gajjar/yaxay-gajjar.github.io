import { motion, useReducedMotion } from 'framer-motion'
import { useAppState } from '../context/AppProviders'
import type { ProfileMode } from '../data/content'

const options: { id: ProfileMode; label: string }[] = [
  { id: 'chro', label: 'Executive CHRO' },
  { id: 'advisory', label: 'PeopleAxis Advisory' },
]

export function ModeSwitcher({
  compact = false,
  layoutId = 'mode-pill',
}: {
  compact?: boolean
  layoutId?: string
}) {
  const { mode, setMode } = useAppState()
  const reduce = useReducedMotion()

  return (
    <div
      role="radiogroup"
      aria-label="Profile mode"
      className={`relative grid grid-cols-2 rounded-full border p-1 ${compact ? 'w-full' : ''}`}
      style={{ borderColor: 'var(--line-strong)', background: 'var(--chip)' }}
    >
      {options.map((option) => {
        const active = mode === option.id
        return (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => setMode(option.id)}
            className="relative z-10 min-h-10 whitespace-nowrap rounded-full px-3 text-[11px] font-semibold tracking-[0.04em] sm:text-xs"
            style={{ color: active ? 'var(--bg)' : 'var(--ink)' }}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                className="absolute inset-0 -z-10 rounded-full"
                style={{
                  background: 'var(--ink)',
                }}
                transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 32 }}
              />
            )}
            <span className="relative">{option.label}</span>
          </button>
        )
      })}
    </div>
  )
}
