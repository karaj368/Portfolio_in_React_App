import { FiMapPin } from 'react-icons/fi'
import { experience } from '../data/profile'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const initials = (company) =>
  company
    .split(' ')
    .map((word) => word[0])
    .slice(0, 2)
    .join('')

export default function Experience() {
  return (
    <section id="experience" className="relative py-20 sm:py-24 lg:py-28">
      <div className="shell">
        <SectionHeading
          align="left"
          eyebrow="Work Experience"
          title="Four years of shipping work that gets used."
          description="From global enterprise clients and agency e-commerce builds to large-scale university portals — each role sharpened a different part of how I build for the web."
        />

        <ol className="relative mt-12 space-y-5 before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-cyan-500/60 before:via-slate-200 before:to-transparent sm:before:left-[23px] dark:before:via-white/10">
          {experience.map((job, index) => (
            <Reveal key={`${job.company}-${job.period}`} as="li" delay={index * 70} className="relative pl-12 sm:pl-16">
              <span className="absolute left-0 top-1 grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white shadow-sm sm:h-12 sm:w-12 dark:border-white/10 dark:bg-[#0b1322]">
                <span className="font-mono text-[11px] font-bold text-cyan-700 dark:text-cyan-400">
                  {initials(job.company)}
                </span>
              </span>

              <div className="surface group p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-500/40 hover:shadow-lg hover:shadow-cyan-500/5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                  <div>
                    <h3 className="text-base font-bold sm:text-[17px]">{job.role}</h3>
                    <p className="mt-0.5 text-[13.5px] font-semibold text-cyan-700 dark:text-cyan-400">{job.company}</p>
                  </div>
                  <div className="flex flex-col items-start gap-1 sm:items-end">
                    <span
                      className={`rounded-full px-2.5 py-1 font-mono text-[10.5px] font-medium ${
                        job.current
                          ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-500/20 dark:bg-emerald-400/10 dark:text-emerald-300 dark:ring-emerald-400/20'
                          : 'bg-slate-100 text-slate-600 dark:bg-white/5 dark:text-slate-300'
                      }`}
                    >
                      {job.period}
                    </span>
                    <span className="flex items-center gap-1 font-mono text-[10.5px] text-slate-400">
                      <FiMapPin className="h-3 w-3" aria-hidden="true" />
                      {job.location}
                    </span>
                  </div>
                </div>

                <ul className="mt-4 space-y-2">
                  {job.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-2.5 text-[13.5px] leading-relaxed text-slate-600 dark:text-slate-400">
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600" />
                      {bullet}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {job.stack.map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
