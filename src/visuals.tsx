import { useRef, useState, type PointerEvent } from 'react'
import type { CaseStudy } from './data'

export function WorkShowcase({
  item,
  onOpen,
}: {
  item: CaseStudy
  onOpen: () => void
}) {
  const frameRef = useRef<HTMLButtonElement>(null)
  const [activePill, setActivePill] = useState(item.pills[0] ?? '')

  const onMove = (event: PointerEvent<HTMLButtonElement>) => {
    const node = frameRef.current
    if (!node) return
    const box = node.getBoundingClientRect()
    const x = (event.clientX - box.left) / box.width
    const y = (event.clientY - box.top) / box.height
    node.style.setProperty('--tilt-x', `${(0.5 - y) * 10}deg`)
    node.style.setProperty('--tilt-y', `${(x - 0.5) * 12}deg`)
    node.style.setProperty('--zoom-x', `${x * 100}%`)
    node.style.setProperty('--zoom-y', `${y * 100}%`)
  }

  const onLeave = () => {
    const node = frameRef.current
    if (!node) return
    node.style.setProperty('--tilt-x', '0deg')
    node.style.setProperty('--tilt-y', '0deg')
  }

  return (
    <div className="work-showcase">
      <button
        ref={frameRef}
        type="button"
        className="work-showcase-frame"
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        onClick={onOpen}
        aria-label={`Open ${item.title} case study`}
      >
        <img src={item.visual} alt="" width={1120} height={840} />
        <span className="work-showcase-glow" aria-hidden="true" />
      </button>
      <div className="work-pills" role="group" aria-label={`${item.title} highlights`}>
        {item.pills.map((pill) => (
          <button
            key={pill}
            type="button"
            className={pill === activePill ? 'is-active' : undefined}
            onClick={() => setActivePill(pill)}
          >
            {pill}
          </button>
        ))}
      </div>
    </div>
  )
}
