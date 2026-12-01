import { useEffect, useRef, useState } from 'react'
import { FiCheckCircle, FiLoader, FiSend, FiX } from 'react-icons/fi'
import { profile } from '../data/profile'

const STORAGE_KEY = 'portfolio-lead-popup'
const OPEN_DELAY = 5000
const initialForm = { name: '', email: '', interest: 'Frontend role', message: '' }

const interestOptions = ['Frontend role', 'React project', 'WordPress / WooCommerce', 'Something else']

export default function LeadPopup() {
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState(false)
  const firstFieldRef = useRef(null)

  // Open once, five seconds after the visitor lands on the site.
  useEffect(() => {
    let alreadyShown = false
    try {
      alreadyShown = window.sessionStorage.getItem(STORAGE_KEY) === '1'
    } catch {
      /* storage can be unavailable */
    }
    if (alreadyShown) return undefined

    const timer = window.setTimeout(() => {
      setOpen(true)
      try {
        window.sessionStorage.setItem(STORAGE_KEY, '1')
      } catch {
        /* ignore write failures */
      }
    }, OPEN_DELAY)

    return () => window.clearTimeout(timer)
  }, [])

  // Lock scrolling and wire up Escape while the dialog is visible.
  useEffect(() => {
    if (!open) return undefined

    const previousFocus = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    firstFieldRef.current?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
      if (previousFocus instanceof HTMLElement) previousFocus.focus()
    }
  }, [open])

  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Please add your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) nextErrors.email = 'Please add a valid email address.'
    if (form.message.trim().length < 10) nextErrors.message = 'Please write at least 10 characters.'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return

    setSending(true)
    setSendError(false)

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY,
          name: form.name.trim(),
          email: form.email.trim(),
          subject: `Portfolio enquiry: ${form.interest}`,
          message: `${form.message.trim()}\n\nInterested in: ${form.interest}`,
          from_name: 'Karaj Singh Portfolio',
        }),
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to send your message.')
      }

      setSent(true)
    } catch {
      setSendError(true)
    } finally {
      setSending(false)
    }
  }

  const close = () => setOpen(false)

  if (!open) return null

  const inputClass =
    'w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-[13.5px] text-slate-800 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/10 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-cyan-400'
  const labelClass =
    'mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400'

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center p-4 sm:items-center">
      <button
        type="button"
        aria-label="Close popup"
        onClick={close}
        className="absolute inset-0 cursor-default bg-slate-950/55 backdrop-blur-sm"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="lead-popup-title"
        className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-2xl shadow-slate-950/30 dark:border-white/10 dark:bg-[#0a1120]"
      >
        <div aria-hidden="true" className="h-1.5 w-full bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-500" />

        <button
          type="button"
          onClick={close}
          aria-label="Close popup"
          className="absolute right-3.5 top-4 grid h-9 w-9 place-items-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-white/10 dark:hover:text-white"
        >
          <FiX className="h-4.5 w-4.5" aria-hidden="true" />
        </button>

        <div className="p-6 sm:p-7">
          {sent ? (
            <div className="py-6 text-center">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-500/20 dark:bg-emerald-400/10 dark:text-emerald-300 dark:ring-emerald-400/20">
                <FiCheckCircle className="h-7 w-7" aria-hidden="true" />
              </span>
              <h2 id="lead-popup-title" className="mt-4 text-xl font-extrabold">
                Thanks, {form.name.trim().split(' ')[0] || 'there'}!
              </h2>
              <p className="mx-auto mt-2 max-w-sm text-[13.5px] leading-relaxed text-slate-500 dark:text-slate-400">
                Your request has been sent successfully. I&apos;ll get back to you soon.
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="btn-primary mt-5 w-full"
              >
                Email me instead
              </a>
              <button
                type="button"
                onClick={close}
                className="mt-3 text-[12.5px] font-semibold text-slate-500 transition-colors hover:text-cyan-600 dark:text-slate-400 dark:hover:text-cyan-400"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <span className="pill">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-500" />
                Quick intro
              </span>
              <h2 id="lead-popup-title" className="mt-3 text-[22px] leading-tight">
                Let&apos;s talk about your next build.
              </h2>
              <p className="mt-2 text-[13.5px] leading-relaxed text-slate-500 dark:text-slate-400">
                Share a few details and I&apos;ll get back to you with ideas, timelines and next steps.
              </p>

              <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label htmlFor="popup-name" className={labelClass}>
                    Your name
                  </label>
                  <input
                    ref={firstFieldRef}
                    id="popup-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Jane Cooper"
                    value={form.name}
                    onChange={update('name')}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'popup-name-error' : undefined}
                    className={inputClass}
                  />
                  {errors.name ? (
                    <p id="popup-name-error" className="mt-1 text-[11px] font-medium text-rose-500">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="popup-email" className={labelClass}>
                    Email
                  </label>
                  <input
                    id="popup-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={update('email')}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'popup-email-error' : undefined}
                    className={inputClass}
                  />
                  {errors.email ? (
                    <p id="popup-email-error" className="mt-1 text-[11px] font-medium text-rose-500">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-3.5">
                <label htmlFor="popup-interest" className={labelClass}>
                  I&apos;m reaching out about
                </label>
                <select
                  id="popup-interest"
                  name="interest"
                  value={form.interest}
                  onChange={update('interest')}
                  className={inputClass}
                >
                  {interestOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-3.5">
                <label htmlFor="popup-message" className={labelClass}>
                  Message
                </label>
                <textarea
                  id="popup-message"
                  name="message"
                  rows={4}
                  placeholder="A sentence or two about what you need…"
                  value={form.message}
                  onChange={update('message')}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'popup-message-error' : undefined}
                  className={`${inputClass} resize-none`}
                />
                {errors.message ? (
                  <p id="popup-message-error" className="mt-1 text-[11px] font-medium text-rose-500">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              <button type="submit" disabled={sending} className="btn-primary group mt-4 w-full disabled:cursor-not-allowed disabled:opacity-70">
                {sending ? 'Sending...' : 'Send request'}
                {sending ? (
                  <FiLoader className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <FiSend
                    className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                )}
              </button>

              {sendError ? (
                <p role="alert" className="mt-2.5 text-center text-[11px] leading-relaxed text-rose-500">
                  Sorry, your request could not be sent. Please try again or email {profile.email} directly.
                </p>
              ) : (
                <p className="mt-2.5 text-center text-[11px] text-slate-400">Press Esc to close.</p>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
