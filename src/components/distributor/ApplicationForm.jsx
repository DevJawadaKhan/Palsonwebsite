import { useState } from 'react'
import { businessTypes, contact, applicationEmails } from '../../data/site.js'
import Icon from '../ui/Icon.jsx'

// Set VITE_FORM_ENDPOINT (e.g. a Formspree or backend URL) to post applications directly.
// Without it, submitting opens the visitor's email app with the application filled in.
const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT
const MAX_FILE_MB = 5

const fields = [
  { name: 'full_name', label: 'Name', autoComplete: 'name', required: true },
  { name: 'company_name', label: 'Company name', autoComplete: 'organization', required: true },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', required: true },
  { name: 'phone', label: 'Contact number', type: 'tel', autoComplete: 'tel', required: true },
  { name: 'company_website', label: 'Company website', type: 'url', autoComplete: 'url', placeholder: 'https://' },
  { name: 'country', label: 'Country and city', autoComplete: 'country-name', required: true },
]

function validate(data, file) {
  const errors = {}
  for (const f of fields) {
    if (f.required && !data.get(f.name)?.toString().trim()) errors[f.name] = `Please enter your ${f.label.toLowerCase()}.`
  }
  const email = data.get('email')?.toString().trim()
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Please enter a valid email address.'
  if (file) {
    if (file.type !== 'application/pdf') errors.company_profile = 'Please upload a PDF file.'
    else if (file.size > MAX_FILE_MB * 1024 * 1024) errors.company_profile = `The file must be ${MAX_FILE_MB} MB or smaller.`
  }
  return errors
}

function mailtoFor(data) {
  const lines = [
    `Name: ${data.get('full_name')}`,
    `Company: ${data.get('company_name')}`,
    `Email: ${data.get('email')}`,
    `Phone: ${data.get('phone')}`,
    `Website: ${data.get('company_website') || '—'}`,
    `Country and city: ${data.get('country')}`,
    `Business type: ${data.get('business_type') || '—'}`,
    '',
    'About the business:',
    data.get('message') || '—',
  ]
  const subject = `Distributor application — ${data.get('company_name')}`
  return `mailto:${applicationEmails.join(',')}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`
}

export default function ApplicationForm() {
  const [errors, setErrors] = useState({})
  const [fileName, setFileName] = useState('')
  const [status, setStatus] = useState('idle') // idle | sending | sent | mailto | error

  async function onSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    if (data.get('pd_hp')) return // honeypot filled: almost certainly a bot

    const file = form.company_profile.files[0]
    const found = validate(data, file)
    setErrors(found)
    const firstInvalid = Object.keys(found)[0]
    if (firstInvalid) {
      form.elements[firstInvalid]?.focus()
      return
    }

    if (!ENDPOINT) {
      window.location.href = mailtoFor(data)
      setStatus('mailto')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(ENDPOINT, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      if (!res.ok) throw new Error(res.statusText)
      setStatus('sent')
      form.reset()
      setFileName('')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent' || status === 'mailto') {
    return (
      <div role="status" className="flex flex-col items-start rounded-[28px] bg-white p-8 ring-1 ring-black/5 sm:p-12">
        <span className="grid size-14 place-items-center rounded-full bg-brand text-white">
          <Icon name="check" size={26} strokeWidth={2.5} />
        </span>
        <h3 className="mt-8 text-3xl font-semibold">{status === 'sent' ? 'Application received.' : 'Almost there.'}</h3>
        <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">
          {status === 'sent'
            ? 'Thank you. Our team will review your details and contact you about your region and terms.'
            : `Your email app should have opened with your application filled in. Attach your company profile if you have one, then press send.`}
        </p>
        <button type="button" onClick={() => setStatus('idle')} className="mt-8 font-semibold text-brand hover:underline">
          Back to the form
        </button>
      </div>
    )
  }

  const fieldError = (name) =>
    errors[name] && (
      <p id={`${name}-error`} className="mt-2 text-sm text-brand">
        {errors[name]}
      </p>
    )

  return (
    <form onSubmit={onSubmit} noValidate className="relative overflow-hidden rounded-[28px] bg-white p-6 ring-1 ring-black/5 sm:p-10">
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((f) => (
          <div key={f.name}>
            <label htmlFor={f.name} className="mb-2 block text-sm font-medium">
              {f.label} {f.required && <span className="text-brand">*</span>}
            </label>
            <input
              id={f.name}
              name={f.name}
              type={f.type ?? 'text'}
              autoComplete={f.autoComplete}
              placeholder={f.placeholder}
              aria-invalid={Boolean(errors[f.name])}
              aria-describedby={errors[f.name] ? `${f.name}-error` : undefined}
              className={`field ${errors[f.name] ? 'border-brand' : ''}`}
            />
            {fieldError(f.name)}
          </div>
        ))}

        <div className="sm:col-span-2">
          <label htmlFor="business_type" className="mb-2 block text-sm font-medium">
            Business type
          </label>
          <div className="relative">
            <select id="business_type" name="business_type" defaultValue="" className="field appearance-none pr-12">
              <option value="">Select one</option>
              {businessTypes.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
            <Icon name="chevronDown" size={18} className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-muted" />
          </div>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-2 block text-sm font-medium">
            About your business
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            placeholder="Markets you cover, brands you carry, your sales channels…"
            className="field resize-y"
          />
        </div>

        <div className="sm:col-span-2">
          <span className="mb-2 block text-sm font-medium">Company profile (PDF)</span>
          <label
            htmlFor="company_profile"
            className={`flex cursor-pointer items-center gap-4 rounded-xl border border-dashed px-4 py-4 transition-colors hover:border-ink ${
              errors.company_profile ? 'border-brand' : 'border-ink/20'
            }`}
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-cream">
              <Icon name="upload" size={18} />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[15px] font-medium">{fileName || 'Choose a file'}</span>
              <span className="block text-sm text-muted">PDF only, up to {MAX_FILE_MB} MB. Optional.</span>
            </span>
          </label>
          <input
            id="company_profile"
            name="company_profile"
            type="file"
            accept="application/pdf"
            className="sr-only"
            aria-invalid={Boolean(errors.company_profile)}
            aria-describedby={errors.company_profile ? 'company_profile-error' : undefined}
            onChange={(e) => setFileName(e.target.files[0]?.name ?? '')}
          />
          {fieldError('company_profile')}
        </div>

        {/* Honeypot: hidden from people, tempting to bots. */}
        <div aria-hidden="true" className="absolute -left-[9999px]">
          <label htmlFor="pd_hp">Leave this field empty</label>
          <input id="pd_hp" name="pd_hp" type="text" tabIndex={-1} autoComplete="off" />
        </div>
      </div>

      {status === 'error' && (
        <p role="alert" className="mt-6 rounded-xl bg-brand/10 px-4 py-3 text-sm text-brand-dark">
          Something went wrong sending your application. Please try again, or email us at {contact.email}.
        </p>
      )}

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">
          <span className="text-brand">*</span> Required. We reply to every application.
        </p>
        <button
          type="submit"
          disabled={status === 'sending'}
          className="group inline-flex h-13 items-center justify-center gap-2.5 rounded-full bg-brand px-8 font-semibold text-white transition-colors hover:bg-brand-dark disabled:opacity-60"
        >
          {status === 'sending' ? 'Sending…' : 'Submit application'}
          <Icon name="arrowRight" size={18} className="transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>
    </form>
  )
}
