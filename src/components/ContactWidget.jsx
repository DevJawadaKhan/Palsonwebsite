import { useEffect, useRef, useState } from 'react'
import { contact } from '../data/site.js'
import Icon from './ui/Icon.jsx'

const WHATSAPP_PATH =
  'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z'

const options = [
  {
    label: 'WhatsApp',
    hint: 'Chat with us',
    href: `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent('Hello Palson, I would like to know more about your products.')}`,
    external: true,
    tone: 'bg-[#25D366] text-white',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d={WHATSAPP_PATH} />
      </svg>
    ),
  },
  {
    label: 'Call us',
    hint: contact.phone,
    href: `tel:${contact.phone.replace(/\s/g, '')}`,
    tone: 'bg-ink text-white',
    icon: <Icon name="phone" size={20} />,
  },
  {
    label: 'Email',
    hint: contact.email,
    href: `mailto:${contact.email}`,
    tone: 'bg-brand text-white',
    icon: <Icon name="mail" size={20} />,
  },
]

// A friendly character that waves hello.
function Waver() {
  return (
    <svg viewBox="0 0 48 48" className="size-full" aria-hidden="true">
      <rect width="48" height="48" fill="#fff4ec" />
      {/* body */}
      <path d="M8 48c0-10 7-15 16-15s16 5 16 15z" fill="#d5202b" />
      {/* neck + head */}
      <rect x="21" y="28" width="6" height="7" rx="2" fill="#f2b88f" />
      <circle cx="24" cy="21" r="10" fill="#f8c9a4" />
      {/* hair */}
      <path d="M13.5 20c-.5-7 4-11.5 10.5-11.5S35 13 34.5 20c-2-3-5-4.5-10.5-4.5S15.5 17 13.5 20z" fill="#2a1d18" />
      {/* face */}
      <circle cx="20" cy="22" r="1.3" fill="#2a1d18" />
      <circle cx="28" cy="22" r="1.3" fill="#2a1d18" />
      <path d="M20 26.2c1.2 1.6 6.8 1.6 8 0" fill="none" stroke="#2a1d18" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="17.5" cy="25" r="1.7" fill="#f08a7e" opacity=".5" />
      <circle cx="30.5" cy="25" r="1.7" fill="#f08a7e" opacity=".5" />
      {/* waving arm */}
      <g className="animate-wave" style={{ transformOrigin: '36px 41px' }}>
        <path d="M35 42c1-5 2.5-9 4.5-12" stroke="#d5202b" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <circle cx="40" cy="27.5" r="3.2" fill="#f8c9a4" />
      </g>
    </svg>
  )
}

export default function ContactWidget() {
  const [open, setOpen] = useState(false)
  const [greeting, setGreeting] = useState(false)
  const root = useRef(null)

  // Say hi shortly after load, then tuck the bubble away again.
  useEffect(() => {
    const show = setTimeout(() => setGreeting(true), 2500)
    const hide = setTimeout(() => setGreeting(false), 11000)
    return () => {
      clearTimeout(show)
      clearTimeout(hide)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const onDown = (e) => root.current && !root.current.contains(e.target) && setOpen(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onDown)
    }
  }, [open])

  return (
    <div
      ref={root}
      className="fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 flex flex-col items-end gap-3 sm:right-[max(1.5rem,env(safe-area-inset-right))] sm:bottom-[max(1.5rem,env(safe-area-inset-bottom))]"
    >
      {open && (
        <ul
          id="contact-menu"
          className="w-[min(18rem,calc(100vw-2rem))] origin-bottom-right animate-pop space-y-1 rounded-3xl bg-white p-2 shadow-[0_24px_60px_-20px_rgba(22,22,24,0.45)] ring-1 ring-black/5"
        >
          <li className="px-4 pt-3 pb-2">
            <p className="font-display text-lg font-semibold">Contact us</p>
            <p className="text-sm text-muted">We usually reply within a working day.</p>
          </li>
          {options.map((o) => (
            <li key={o.label}>
              <a
                href={o.href}
                {...(o.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="flex items-center gap-3 rounded-2xl p-2.5 transition-colors hover:bg-cream"
              >
                <span className={`grid size-11 shrink-0 place-items-center rounded-full ${o.tone}`}>{o.icon}</span>
                <span className="min-w-0">
                  <span className="block text-[15px] font-semibold">{o.label}</span>
                  <span className="block truncate text-sm text-muted">{o.hint}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}

      <div className="relative">
        {greeting && !open && (
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="absolute right-[4.5rem] bottom-3 animate-pop origin-bottom-right rounded-2xl rounded-br-sm bg-white px-4 py-2.5 text-sm font-semibold whitespace-nowrap shadow-xl ring-1 ring-black/5"
          >
            Hi! Need help? 👋
          </button>
        )}

        <button
          type="button"
          onClick={() => {
            setOpen((v) => !v)
            setGreeting(false)
          }}
          aria-expanded={open}
          aria-controls="contact-menu"
          aria-label={open ? 'Close contact menu' : 'Contact us'}
          className="group relative grid size-16 place-items-center sm:size-[68px] overflow-hidden rounded-full shadow-[0_14px_34px_-8px_rgba(213,32,43,0.55)] transition-transform duration-300 hover:scale-105 active:scale-95"
        >
          {/* Rotating gradient glare around the border. */}
          <span
            aria-hidden="true"
            className="absolute -inset-[60%] animate-glare bg-[conic-gradient(from_0deg,#d5202b,#ff9a8b,#ffffff,#25d366,#d5202b)]"
          />
          <span className="absolute inset-[3.5px] overflow-hidden rounded-full bg-white">
            {open ? (
              <span className="grid size-full place-items-center bg-ink text-white">
                <Icon name="close" size={26} />
              </span>
            ) : (
              <Waver />
            )}
          </span>
        </button>
      </div>
    </div>
  )
}
