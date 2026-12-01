import { useState } from 'react'
import { FiCheck, FiCopy, FiGlobe, FiLoader, FiMail, FiMapPin, FiSend, FiPhone } from 'react-icons/fi'
import { profile } from '../data/profile'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const initialForm = { name: '', email: '', subject: '', message: '' }

const contactRows = [
  {
    icon: FiMail,
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    copyable: true,
    iconClass: 'bg-cyan-50 text-cyan-600 ring-cyan-500/15 dark:bg-cyan-400/10 dark:text-cyan-400 dark:ring-cyan-400/20',
  },
  {
    icon: FiPhone,
    label: 'Phone',
    value: profile.phone,
    href: `tel:${profile.phoneHref}`,
    iconClass:
      'bg-emerald-50 text-emerald-600 ring-emerald-500/15 dark:bg-emerald-400/10 dark:text-emerald-400 dark:ring-emerald-400/20',
  },
  {
    icon: FiMapPin,
    label: 'Location',
    value: profile.location,
    iconClass:
      'bg-blue-50 text-blue-600 ring-blue-500/15 dark:bg-blue-400/10 dark:text-blue-400 dark:ring-blue-400/20',
  },
  {
    icon: FiGlobe,
    label: 'Portfolio',
    value: profile.portfolioLabel,
    href: profile.portfolio,
    external: true,
    iconClass:
      'bg-violet-50 text-violet-600 ring-violet-500/15 dark:bg-violet-400/10 dark:text-violet-400 dark:ring-violet-400/20',
  },
]

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [copied, setCopied] = useState(false)

  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
    setStatus('idle')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Please add your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) nextErrors.email = 'Please add a valid email address.'
    if (!form.message.trim() || form.message.trim().length < 10) nextErrors.message = 'Please write at least 10 characters.'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return

    setStatus('sending')

    const payload = {
      access_key: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY,
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim() || `Portfolio enquiry from ${form.name.trim()}`,
      message: form.message.trim(),
      from_name: 'Karaj Singh Portfolio',
    }

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to send your message.')
      }

      setForm(initialForm)
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const inputClass =
    'w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-[13.5px] text-slate-800 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/10 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-cyan-400'

  return (
    <section id="contact" className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute bottom-0 left-1/2 h-80 w-[48rem] -translate-x-1/2 rounded-full bg-cyan-400/10 blur-[120px] dark:bg-cyan-500/[0.07]" />
      </div>

      <div className="shell">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <div className="min-w-0">
           

            <div className="space-y-2.5">
              {contactRows.map(({ icon: Icon, label, value, href, external, copyable, iconClass }) => (
                <div
                  key={label}
                  className="group flex min-h-24 items-center gap-4 rounded-[20px] border border-slate-200/80 bg-white p-4 shadow-[0_8px_24px_-18px_rgba(15,23,42,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-500/30 hover:shadow-lg dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-cyan-400/30 sm:gap-5 sm:px-5"
                >
                  <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ring-1 sm:h-14 sm:w-14 ${iconClass}`}>
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="mt-1 block break-words text-[14px] font-bold text-slate-900 transition-colors hover:text-cyan-700 dark:text-white dark:hover:text-cyan-300 sm:text-[15px]"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="mt-1 break-words text-[14px] font-bold text-slate-900 dark:text-white sm:text-[15px]">
                        {value}
                      </p>
                    )}
                  </div>
                  {copyable ? (
                    <button
                      type="button"
                      onClick={copyEmail}
                      aria-label={copied ? 'Email copied' : 'Copy email address'}
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-slate-400 opacity-0 transition-all hover:bg-slate-100 hover:text-cyan-600 focus-visible:opacity-100 group-hover:opacity-100 dark:hover:bg-white/10 dark:hover:text-cyan-400"
                    >
                      {copied ? <FiCheck className="h-4 w-4 text-emerald-500" /> : <FiCopy className="h-4 w-4" />}
                    </button>
                  ) : null}
                </div>
              ))}
            </div>
          </div>

          <Reveal delay={100}>
            <form onSubmit={handleSubmit} noValidate className="surface p-6 sm:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                    Your name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Jane Cooper"
                    value={form.name}
                    onChange={update('name')}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    className={inputClass}
                  />
                  {errors.name ? (
                    <p id="name-error" className="mt-1.5 text-[11.5px] font-medium text-rose-500">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="email" className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={update('email')}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    className={inputClass}
                  />
                  {errors.email ? (
                    <p id="email-error" className="mt-1.5 text-[11.5px] font-medium text-rose-500">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="subject" className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                  Subject <span className="text-slate-400 normal-case tracking-normal">(optional)</span>
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="Frontend role / project enquiry"
                  value={form.subject}
                  onChange={update('subject')}
                  className={inputClass}
                />
              </div>

              <div className="mt-4">
                <label htmlFor="message" className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Tell me about the role, the project or the problem you're solving…"
                  value={form.message}
                  onChange={update('message')}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  className={`${inputClass} resize-none`}
                />
                {errors.message ? (
                  <p id="message-error" className="mt-1.5 text-[11.5px] font-medium text-rose-500">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              <button type="submit" disabled={status === 'sending'} className="btn-primary group mt-5 w-full disabled:cursor-not-allowed disabled:opacity-70">
                {status === 'sending' ? 'Sending...' : 'Send message'}
                {status === 'sending' ? (
                  <FiLoader className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <FiSend className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                )}
              </button>

              {status === 'sent' ? (
                <p
                  role="status"
                  className="mt-3 flex items-start gap-2 rounded-xl border border-emerald-500/25 bg-emerald-50 px-3.5 py-3 text-[12px] leading-relaxed text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300"
                >
                  <FiCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  Thanks! Your message has been sent successfully.
                </p>
              ) : null}

              {status === 'error' ? (
                <p
                  role="alert"
                  className="mt-3 rounded-xl border border-rose-500/25 bg-rose-50 px-3.5 py-3 text-[12px] leading-relaxed text-rose-700 dark:bg-rose-400/10 dark:text-rose-300"
                >
                  Sorry, your message could not be sent. Please try again or email {profile.email} directly.
                </p>
              ) : null}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
