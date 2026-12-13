import { Link } from 'react-router-dom'
import { contact, socials, companyName, navLinks, catalogues, profiles, externalSite } from '../data/site.js'
import { pdfDoc } from '../lib/pdf.js'
import Logo from './ui/Logo.jsx'
import Icon from './ui/Icon.jsx'
import SocialIcon from './SocialIcon.jsx'

const liveSocials = socials.filter((s) => s.href && s.href !== '#')
const latestProfile = profiles.find((p) => p.file)

export default function Footer() {
  return (
    <footer className="bg-night text-white/70">
      <div className="container-x">
        <div className="flex flex-col gap-8 border-b border-white/10 py-16 md:flex-row md:items-end md:justify-between md:py-20">
          <h2 className="max-w-2xl text-4xl leading-[1.05] font-semibold text-white sm:text-6xl">
            Let’s bring Palson to <span className="text-brand">your market.</span>
          </h2>
          <Link
            to="/distributor#apply"
            className="group inline-flex h-14 shrink-0 items-center gap-3 self-start rounded-full bg-white px-7 font-semibold text-ink transition-colors hover:bg-brand hover:text-white md:self-auto"
          >
            Apply to distribute
            <Icon name="arrowRight" size={18} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <div className="max-w-xs">
            <Logo light className="h-8" />
            <p className="mt-6 leading-relaxed">
              Household appliances designed in Barcelona and built to last — for kitchens, personal care and home care.
            </p>
            {liveSocials.length > 0 && (
              <ul className="mt-8 flex gap-2">
                {liveSocials.map((s) => (
                  <li key={s.name}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.name}
                      className="grid size-10 place-items-center rounded-full border border-white/15 text-white transition-colors hover:border-brand hover:bg-brand"
                    >
                      <SocialIcon name={s.name} />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-[0.18em] text-white uppercase">Explore</h3>
            <ul className="mt-6 space-y-3">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-[0.18em] text-white uppercase">Downloads</h3>
            <ul className="mt-6 space-y-3">
              <li>
                <a href={pdfDoc('', catalogues[0].file).fallback} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
                  Catalogue {catalogues[0].year}
                </a>
              </li>
              {latestProfile && (
                <li>
                  <a href={pdfDoc('', latestProfile.file).fallback} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
                    {latestProfile.title}
                  </a>
                </li>
              )}
              <li>
                <a href={externalSite.href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
                  {externalSite.label} ↗
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-[0.18em] text-white uppercase">Headquarters</h3>
            <address className="mt-6 space-y-4 not-italic">
              <p className="flex gap-3">
                <Icon name="pin" size={18} className="mt-0.5 shrink-0 text-brand" />
                <span>
                  {contact.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </p>
              <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="flex gap-3 transition-colors hover:text-white">
                <Icon name="phone" size={18} className="mt-0.5 shrink-0 text-brand" />
                {contact.phone}
              </a>
              <a href={`mailto:${contact.email}`} className="flex gap-3 transition-colors hover:text-white">
                <Icon name="mail" size={18} className="mt-0.5 shrink-0 text-brand" />
                {contact.email}
              </a>
            </address>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/10 py-8 text-sm text-white/45 sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {companyName}
          </p>
          <p>
            Designed by{' '}
            <a
              href="https://jawadahmedkhan.site"
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              Jawad Ahmed Khan
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
