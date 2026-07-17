import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useMotionValue } from 'framer-motion'

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

// One stat that counts up from 0 to `value` when scrolled into view.
function Stat({ value, prefix = '', suffix = '', label, delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const mv = useMotionValue(0)
  const decimals = Number.isInteger(value) ? 0 : 1
  const format = (n) =>
    n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
  const [display, setDisplay] = useState(format(0))

  useEffect(() => {
    if (!inView) return
    if (prefersReducedMotion()) {
      setDisplay(format(value))
      return
    }
    const controls = animate(mv, value, {
      duration: 1.8,
      delay,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(format(v)),
    })
    return controls.stop
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, value])

  return (
    <div ref={ref} className="text-center">
      <p className="font-display text-4xl font-semibold text-caramel sm:text-5xl">
        {prefix}
        {display}
        {suffix}
      </p>
      <p className="mt-2 text-sm font-medium tracking-wide text-cream-muted">{label}</p>
    </div>
  )
}

export default function StatsRow({ stats = [] }) {
  if (!stats.length) return null
  return (
    <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
      {stats.map((stat, i) => (
        <Stat key={stat.label} {...stat} delay={i * 0.1} />
      ))}
    </div>
  )
}
