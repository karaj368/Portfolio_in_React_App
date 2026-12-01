import { FiArrowRight, FiArrowUpRight, FiDownload, FiMail, FiMapPin, FiPhone } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { stats, profile } from '../data/profile'

const codeLines = [
  [
    { t: 'const', c: 'text-violet-400' },
    { t: ' developer ', c: 'text-sky-300' },
    { t: '= {', c: 'text-slate-500' },
  ],
  [
    { t: '  name', c: 'text-cyan-300' },
    { t: ': ', c: 'text-slate-500' },
    { t: "'Karaj Singh'", c: 'text-emerald-300' },
    { t: ',', c: 'text-slate-500' },
  ],
  [
    { t: '  role', c: 'text-cyan-300' },
    { t: ': ', c: 'text-slate-500' },
    { t: "'Frontend & React Developer'", c: 'text-emerald-300' },
    { t: ',', c: 'text-slate-500' },
  ],
  [
    { t: '  experience', c: 'text-cyan-300' },
    { t: ': ', c: 'text-slate-500' },
    { t: "'4+ years'", c: 'text-emerald-300' },
    { t: ',', c: 'text-slate-500' },
  ],
  [
    { t: '  stack', c: 'text-cyan-300' },
    { t: ': [', c: 'text-slate-500' },
    { t: "'React'", c: 'text-emerald-300' },
    { t: ', ', c: 'text-slate-500' },
    { t: "'Tailwind'", c: 'text-emerald-300' },
    { t: ', ', c: 'text-slate-500' },
    { t: "'Node'", c: 'text-emerald-300' },
    { t: '],', c: 'text-slate-500' },
  ],
  [
    { t: '  basedIn', c: 'text-cyan-300' },
    { t: ': ', c: 'text-slate-500' },
    { t: "'Delhi NCR, India'", c: 'text-emerald-300' },
    { t: ',', c: 'text-slate-500' },
  ],
  [
    { t: '  focus', c: 'text-cyan-300' },
    { t: ': [', c: 'text-slate-500' },
    { t: "'Performance'", c: 'text-amber-300' },
    { t: ', ', c: 'text-slate-500' },
    { t: "'SEO'", c: 'text-amber-300' },
    { t: ', ', c: 'text-slate-500' },
    { t: "'Pixel perfect'", c: 'text-amber-300' },
    { t: '],', c: 'text-slate-500' },
  ],
  [{ t: '}', c: 'text-slate-500' }],
]

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-20">
      {/* Ambient background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid mask-fade opacity-70" />
        <div className="absolute -top-32 left-1/2 h-[38rem] w-[38rem] -translate-x-[62%] rounded-full bg-cyan-400/20 blur-[120px] dark:bg-cyan-500/10" />
        <div className="absolute -top-10 right-0 h-[30rem] w-[30rem] rounded-full bg-indigo-400/20 blur-[120px] dark:bg-indigo-500/10" />
      </div>

      <div className="shell">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.07fr_0.65fr] lg:gap-10">
          {/* Copy */}
          <div className="min-w-0 max-w-2xl">
            <span className="reveal is-visible inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-1.5 text-xs font-medium text-slate-600 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Frontend &amp; React Developer · 4+ Years Experience
            </span>

            <h1 className="mt-6 text-4xl leading-[1.3] sm:text-5xl lg:text-[3.9rem]">
              Hi, I&apos;m{' '}
              <span className="inline-flex items-baseline">
                <span className="gradient-text">Karaj Singh</span>
                <span
                  aria-hidden="true"
                  className="ml-1.5 inline-block h-[0.85em] w-[3px] animate-blink rounded-full bg-gradient-to-b from-cyan-500 to-blue-600 sm:w-1 dark:from-cyan-400 dark:to-blue-500"
                />
              </span>
              <span className="mt-3 block text-xl font-bold text-slate-700 sm:text-2xl lg:text-[1.75rem] dark:text-slate-300">
                I build fast, responsive interfaces that feel effortless.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-[15.5px] leading-relaxed text-slate-600 dark:text-slate-400">
              Frontend &amp; React Developer crafting high-performance web applications, custom digital platforms and
              pixel-perfect responsive experiences — with 4+ years across React, JavaScript, Tailwind CSS, WordPress and
              WooCommerce.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link to="/projects" className="btn-primary group">
                Explore My Work
                <FiArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <a href={profile.resume} download="Karaj-Singh-Resume.pdf" className="btn-ghost">
                <FiDownload className="h-4 w-4 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                Download CV
              </a>

              <Link
              to="/contact"
              className="ml-5 inline-flex items-center gap-1.5 text-sm font-bold text-slate-700 transition-colors hover:text-cyan-600 dark:text-slate-300 dark:hover:text-cyan-400"
            >
              Get in touch
              <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            </div>

            

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[12.5px] font-bold text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <FiMapPin className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                {profile.location}
              </span>
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-1.5 hover:text-cyan-600 dark:hover:text-cyan-400">
                <FiMail className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                {profile.email}
              </a>
              <a href={`tel:${profile.phoneHref}`} className="inline-flex items-center gap-1.5 hover:text-cyan-600 dark:hover:text-cyan-400">
                <FiPhone className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                {profile.phone}
              </a>
            </div>
          </div>

          {/* Visual */}
          <div className="relative mx-auto w-full min-w-0 max-w-[34rem] lg:mx-0">
            <div aria-hidden="true" className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-br from-cyan-400/25 via-blue-500/10 to-indigo-500/25 blur-2xl dark:from-cyan-500/15 dark:via-blue-600/10 dark:to-indigo-500/20" />

            <div className="relative animate-float-slower rounded-[1.75rem] border border-white/70 bg-white/70 p-2.5 shadow-[0_30px_70px_-30px_rgba(15,23,42,0.45)] backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04] dark:shadow-[0_30px_70px_-30px_rgba(0,0,0,0.9)]">
              <div className="overflow-hidden rounded-[1.35rem] border border-slate-200/80 dark:border-white/10">
                {/* Browser chrome */}
                <div className="flex items-center gap-2 border-b border-slate-200/80 bg-slate-50/90 px-4 py-2.5 dark:border-white/10 dark:bg-white/[0.04]">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 flex-1 truncate rounded-md bg-white px-3 py-1 font-mono text-[10px] text-slate-500 ring-1 ring-slate-200/80 dark:bg-slate-900/60 dark:text-slate-400 dark:ring-white/10">
                    {profile.portfolioLabel}
                  </span>
                </div>

                <div className="relative overflow-x-auto bg-[#0a1020] px-5 py-5 font-mono text-[11.5px] leading-[1.9] sm:text-[12.5px]">
                  <div className="mb-3 flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-slate-500">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                    developer.js
                  </div>
                  {codeLines.map((line, lineIndex) => (
                    <div key={lineIndex} className="flex gap-4 whitespace-pre">
                      <span className="w-4 select-none text-right text-slate-700">{lineIndex + 1}</span>
                      <span className="min-w-0">
                        {line.map((token, tokenIndex) => (
                          <span key={tokenIndex} className={token.c}>
                            {token.t}
                          </span>
                        ))}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Profile strip */}
              <div className="flex items-center gap-3 px-3 py-3.5">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-cyan-500 to-indigo-600 font-mono text-sm font-bold text-white shadow-md shadow-cyan-600/25">
                  KS
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-slate-900 dark:text-white">{profile.name}</p>
                  <p className="truncate font-mono text-[10.5px] text-slate-500 dark:text-slate-400">
                    Frontend &amp; React Developer · React &amp; Tailwind
                  </p>
                </div>
                <span className="ml-auto hidden shrink-0 items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 font-mono text-[10px] font-medium text-emerald-700 sm:inline-flex dark:bg-emerald-400/10 dark:text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  4+ yrs
                </span>
              </div>
            </div>

            {/* Floating accent */}
            <div className="absolute -right-2 top-8 hidden h-16 w-16 place-items-center rounded-2xl border border-cyan-200/70 bg-gradient-to-br from-cyan-500 to-blue-600 text-white shadow-xl shadow-cyan-600/25 lg:grid">
              <span className="font-mono text-lg font-bold">&lt;/&gt;</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-20 lg:grid-cols-5">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="surface group relative overflow-hidden p-5 text-center transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-500/40 sm:p-6"
              style={{ transitionDelay: `${index * 40}ms` }}
            >
              <div
                aria-hidden="true"
                className="absolute inset-x-0 -top-16 h-16 bg-gradient-to-b from-cyan-400/20 to-transparent opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
              />
              <p className="font-mono text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                {stat.value}
              </p>
              <p className="mt-1 text-[11.5px] font-bold tracking-[0.14em] text-slate-500 dark:text-slate-400">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
