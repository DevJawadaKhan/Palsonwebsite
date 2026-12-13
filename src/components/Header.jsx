import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { navLinks, externalSite, contact } from '../data/site.js'
import Logo from './ui/Logo.jsx'
import Icon from './ui/Icon.jsx'

const desktopLink = ({ isActive }) =>
  `relative py-2 text-[15px] font-medium transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:origin-left after:rounded-full after:bg-brand after:transition-transform after:duration-300 ${
    isActive ? 'text-ink after:scale-x-100' : 'text-ink/70 hover:text-ink after:scale-x-0 hover:after:scale-x-100'
  }`

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock page scroll and allow Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open ? 'border-line bg-cream/85 backdrop-blur-xl' : 'border-transparent bg-cream'
      }`}
    >
      <div className="container-x flex h-[72px] items-center justify-between gap-6">
        <Link to="/" aria-label="Palson home" className="shrink-0">
          <Logo className="h-7 sm:h-8" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
          {navLinks.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={desktopLink}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={externalSite.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-medium text-ink/60 transition-colors hover:text-ink"
          >
            {externalSite.label}
            <Icon name="arrowUpRight" size={15} />
          </a>
          <Link
            to="/distributor#apply"
            className="inline-flex h-10 items-center rounded-full bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
          >
            Become a distributor
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="-mr-2 grid size-11 place-items-center rounded-full transition-colors hover:bg-ink/5 lg:hidden"
        >
          <Icon name={open ? 'close' : 'menu'} size={24} />
        </button>
      </div>
    </header>

      {/* Rendered outside <header>: its backdrop-filter would otherwise trap this fixed panel inside the bar. */}
      {open && (
        <div id="mobile-nav" className="fixed inset-x-0 top-[72px] bottom-0 z-40 flex flex-col overflow-y-auto overscroll-contain bg-cream pb-[env(safe-area-inset-bottom)] lg:hidden">
          <nav aria-label="Mobile" className="container-x flex-1 pt-6">
            {navLinks.map((l, i) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  `flex items-baseline gap-4 border-b border-line py-5 font-display text-3xl font-semibold ${
                    isActive ? 'text-brand' : 'text-ink'
                  }`
                }
              >
                <span className="font-sans text-xs font-medium text-muted">0{i + 1}</span>
                {l.label}
              </NavLink>
            ))}
          </nav>
          <div className="container-x space-y-4 py-8">
            <Link
              to="/distributor#apply"
              className="flex h-13 items-center justify-center rounded-full bg-brand font-semibold text-white"
            >
              Become a distributor
            </Link>
            <div className="flex justify-between text-sm text-muted">
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
              <a href={externalSite.href} target="_blank" rel="noopener noreferrer">
                {externalSite.label} ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
