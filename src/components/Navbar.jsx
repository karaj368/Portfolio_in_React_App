import { useEffect, useState } from 'react'
import { FiArrowUpRight, FiDownload, FiMenu, FiX } from 'react-icons/fi'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { navLinks, profile } from '../data/profile'
import { useScrolled } from '../hooks/useScrollSpy'
import ThemeToggle from './ThemeToggle'

export default function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false)
  const scrolled = useScrolled(20)
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const linkClass = ({ isActive }) =>
    `rounded-full px-3 py-2 text-[12.5px] font-semibold transition-all duration-300 ${
      isActive
        ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md shadow-cyan-600/25'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white'
    }`

  const mobileLinkClass = ({ isActive }) =>
    `rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${
      isActive
        ? 'bg-cyan-50 text-cyan-700 dark:bg-cyan-400/10 dark:text-cyan-300'
        : 'text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-white/5'
    }`

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`mx-auto mt-3 w-[calc(100%-1.5rem)] max-w-7xl rounded-3xl border px-3.5 py-2.5 transition-all duration-500 sm:mt-4 sm:px-4 ${
          scrolled || open
            ? 'border-slate-200/80 bg-white/85 shadow-[0_10px_40px_-18px_rgba(15,23,42,0.3)] backdrop-blur-xl dark:border-white/10 dark:bg-[#0a1120]/85 dark:shadow-[0_10px_40px_-18px_rgba(0,0,0,0.9)]'
            : 'border-transparent bg-transparent'
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label={`${profile.name} — home`}>
            <span className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 font-mono text-[13px] font-bold text-white shadow-lg shadow-cyan-600/25">
              KS
            </span>
            <span className="leading-tight">
              <span className="block text-[13.5px] font-extrabold tracking-tight text-slate-900 dark:text-white">
                {profile.name}
              </span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-cyan-700 dark:text-cyan-400">
                Frontend Developer
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-0.5 rounded-full border border-slate-200/80 bg-white/60 p-1.5 lg:flex dark:border-white/10 dark:bg-white/[0.04]">
            {navLinks.map((link) => (
              <NavLink key={link.path} to={link.path} end={link.path === '/'} className={linkClass}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <a
              href={profile.resume}
              download="Karaj-Singh-Resume.pdf"
              className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 px-4 py-2.5 text-[13px] font-semibold text-white shadow-md shadow-cyan-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-cyan-600/35 xl:inline-flex"
            >
              <FiDownload className="h-4 w-4" aria-hidden="true" />
              Download CV
            </a>
            <Link
              to="/contact"
              className="hidden items-center gap-1 rounded-full border border-cyan-600/25 bg-cyan-50 px-4 py-2.5 text-[13px] font-semibold text-cyan-800 transition-colors hover:border-cyan-600/50 hover:bg-cyan-100 md:inline-flex xl:inline-flex dark:border-cyan-400/25 dark:bg-cyan-400/10 dark:text-cyan-300 dark:hover:bg-cyan-400/15"
            >
              Hire Me
              <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 lg:hidden dark:border-white/15 dark:bg-white/5 dark:text-slate-200"
            >
              {open ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <div
          id="mobile-menu"
          className={`grid overflow-hidden transition-all duration-300 lg:hidden ${
            open ? 'mt-2 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="min-h-0">
            <nav className="flex flex-col gap-1 border-t border-slate-200/80 py-3 dark:border-white/10">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/'}
                  onClick={() => setOpen(false)}
                  className={mobileLinkClass}
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="mt-2 flex gap-2">
                <a
                  href={profile.resume}
                  download="Karaj-Singh-Resume.pdf"
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 px-4 py-2.5 text-[13px] font-semibold text-white"
                >
                  <FiDownload className="h-4 w-4" aria-hidden="true" /> Download CV
                </a>
                <Link
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-[13px] font-semibold text-slate-700 dark:border-white/15 dark:text-slate-200"
                >
                  Hire Me
                </Link>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  )
}
