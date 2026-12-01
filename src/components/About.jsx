import { FiBriefcase, FiCode, FiLayers, FiMail, FiMapPin, FiTarget, FiZap } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { TbSparkles } from 'react-icons/tb'
import { highlights, profile } from '../data/profile'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import Experience from './Experience'
import Education from './Education'

const ICONS = { zap: FiZap, target: FiTarget, layers: FiLayers, sparkles: TbSparkles }

const facts = [
  { icon: FiMapPin, label: 'Based in', value: profile.location },
  { icon: FiBriefcase, label: 'Experience', value: `${profile.experience} in frontend development` },
  { icon: FiCode, label: 'Currently', value: 'React & Frontend Developer at Shobhit University' },
  { icon: FiMail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
]

export default function About() {
  return (
    <>
      <section id="about" className="relative py-20 sm:py-24 lg:py-28">
        <div className="shell">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
          <div className="min-w-0">
            <SectionHeading
              align="left"
              eyebrow="About Me"
              title="Frontend engineering with a product mindset."
              description="I care about how an interface feels as much as how it looks — the load time, the tap target, the transition, the small details recruiters and users notice."
            />

            <Reveal delay={80} className="mt-7 min-w-0 space-y-4 text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">
              <p>{profile.summary}</p>
              <p>{profile.summarySecondary}</p>
              <p>
                Over the last four years I have shipped university portals, e-commerce storefronts, jewellery brand
                sites, healthcare platforms and travel portals — working from Figma and Adobe XD files through to
                production deployment, DNS changes and ongoing server handling.
              </p>
            </Reveal>

            <Reveal delay={140} className="mt-8 flex flex-wrap gap-2">
              {['React JS', 'JavaScript', 'Tailwind CSS', 'WordPress', 'WooCommerce', 'SEO'].map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </Reveal>
          </div>

          <Reveal delay={120} className="min-w-0 lg:pt-4">
            <div className="surface relative overflow-hidden p-6 sm:p-7">
              <div
                aria-hidden="true"
                className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br from-cyan-400/25 to-blue-500/10 blur-2xl"
              />
              <div className="relative">
                <div className="flex items-center gap-3">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-cyan-500 to-indigo-600 font-mono text-sm font-bold text-white shadow-lg shadow-cyan-600/25">
                    KS
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">{profile.name}</p>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.15em] text-cyan-700 dark:text-cyan-400">
                      {profile.role}
                    </p>
                  </div>
                </div>

                <dl className="mt-6 space-y-4 border-t border-slate-100 pt-5 dark:border-white/10">
                  {facts.map(({ icon: Icon, label, value, href }) => (
                    <div key={label} className="flex gap-3">
                      <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-slate-50 text-cyan-600 ring-1 ring-slate-200/80 dark:bg-white/5 dark:text-cyan-400 dark:ring-white/10">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">{label}</dt>
                        <dd className="mt-0.5 break-words text-[13.5px] font-medium text-slate-700 dark:text-slate-200">
                          {href ? (
                            <a href={href} className="transition-colors hover:text-cyan-600 dark:hover:text-cyan-400">
                              {value}
                            </a>
                          ) : (
                            value
                          )}
                        </dd>
                      </div>
                    </div>
                  ))}
                </dl>

                <Link
                  to="/contact"
                  className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3 text-[13px] font-semibold text-slate-700 transition-colors hover:border-cyan-500/40 hover:bg-white hover:text-cyan-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:border-cyan-400/40 dark:hover:text-cyan-300"
                >
                  Let&apos;s work together
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>

       
        </div>
      </section>
      <Experience />
      <Education />
    </>
  )
}
