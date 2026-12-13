import { stats } from '../../data/site.js'
import useCountUp from '../../hooks/useCountUp.js'

function Stat({ value, suffix, label }) {
  const [ref, current] = useCountUp(value)
  return (
    <div ref={ref} className="border-line px-2 py-8 sm:px-8 [&:not(:first-child)]:border-l max-lg:[&:nth-child(3)]:border-l-0 max-lg:[&:nth-child(n+3)]:border-t">
      <p className="font-display text-5xl font-semibold tracking-tight text-ink sm:text-6xl">
        <span className="tabular-nums">{current}</span>
        <span className="text-brand">{suffix}</span>
      </p>
      <p className="mt-3 text-sm font-medium text-muted">{label}</p>
    </div>
  )
}

export default function StatsBand({ className = '' }) {
  return (
    <section aria-label="Palson at a glance" className={`border-y border-line bg-white ${className}`}>
      <div className="container-x grid grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <Stat key={s.label} {...s} />
        ))}
      </div>
    </section>
  )
}
