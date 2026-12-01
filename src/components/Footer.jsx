import { FiArrowUp, FiGlobe, FiMail, FiPhone } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { navLinks, profile } from '../data/profile'

export default function Footer() {
  return (
    <footer className="relative border-t border-slate-200/80 bg-white/60 dark:border-white/10 dark:bg-white/[0.02]">
      <div className="shell py-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 font-mono text-[11px] font-bold text-white shadow-md shadow-cyan-600/25">
                KS
              </span>
              <span className="text-sm font-extrabold tracking-tight text-slate-900 dark:text-white">
                {profile.name}
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-[13px] leading-relaxed text-slate-500 dark:text-slate-400">
              Frontend &amp; React Developer building fast, responsive web applications and pixel-perfect interfaces.
              Based in {profile.location}, working with teams anywhere.
            </p>
            <div className="mt-5 flex gap-2">
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email Karaj Singh"
                className="grid h-9 w-9 place-items-center rounded-full border border-slate-200 text-slate-500 transition-colors hover:border-cyan-500/50 hover:text-cyan-600 dark:border-white/10 dark:text-slate-400 dark:hover:border-cyan-400/50 dark:hover:text-cyan-400"
              >
                <FiMail className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`tel:${profile.phoneHref}`}
                aria-label="Call Karaj Singh"
                className="grid h-9 w-9 place-items-center rounded-full border border-slate-200 text-slate-500 transition-colors hover:border-cyan-500/50 hover:text-cyan-600 dark:border-white/10 dark:text-slate-400 dark:hover:border-cyan-400/50 dark:hover:text-cyan-400"
              >
                <FiPhone className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={profile.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Karaj Singh's portfolio"
                className="grid h-9 w-9 place-items-center rounded-full border border-slate-200 text-slate-500 transition-colors hover:border-cyan-500/50 hover:text-cyan-600 dark:border-white/10 dark:text-slate-400 dark:hover:border-cyan-400/50 dark:hover:text-cyan-400"
              >
                <FiGlobe className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <h2 className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400">Navigation</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="link-muted">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400">Get in touch</h2>
            <ul className="mt-4 space-y-2.5 text-[13px]">
              <li>
                <a href={`mailto:${profile.email}`} className="link-muted break-all">
                  {profile.email}
                </a>
              </li>
              <li>
                <a href={`tel:${profile.phoneHref}`} className="link-muted">
                  {profile.phone}
                </a>
              </li>
              <li>
                <a
                  href={profile.resume}
                  download="Karaj-Singh-Resume.pdf"
                  className="link-muted inline-flex items-center gap-1"
                >
                  Download resume
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200/80 pt-6 sm:flex-row dark:border-white/10">
          <p className="text-[11.5px] text-slate-400">
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <p className="font-mono text-[10.5px] text-slate-400">React · Tailwind CSS · Vite</p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1.5 font-mono text-[10.5px] font-medium text-slate-500 transition-colors hover:border-cyan-500/50 hover:text-cyan-600 dark:border-white/10 dark:text-slate-400 dark:hover:border-cyan-400/50 dark:hover:text-cyan-400"
            >
              Back to top
              <FiArrowUp className="h-3 w-3" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
