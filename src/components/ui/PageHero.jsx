import { Link } from 'react-router-dom'
import Reveal from './Reveal.jsx'

// Header block for inner pages: breadcrumb, oversized title and an intro line.
export default function PageHero({ eyebrow, title, intro, children }) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] size-[520px] rounded-full bg-brand/[0.07] blur-3xl"
      />
      <div className="container-x relative pt-14 pb-16 sm:pt-20 sm:pb-20">
        <Reveal>
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-muted">
            <Link to="/" className="hover:text-ink">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink">{eyebrow}</span>
          </nav>
          <h1 className="mt-8 max-w-4xl text-5xl leading-[0.98] font-semibold sm:text-7xl">{title}</h1>
          {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">{intro}</p>}
          {children && <div className="mt-10 flex flex-wrap gap-3">{children}</div>}
        </Reveal>
      </div>
    </section>
  )
}
