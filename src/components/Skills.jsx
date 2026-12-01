import { extraSkills, skillGroups } from '../data/profile'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import TechIcon from './TechIcon'

export default function Skills() {
  return (
    <section id="skills" className="relative py-20 sm:py-24 lg:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-24 h-72 w-[46rem] -translate-x-1/2 rounded-full bg-cyan-400/10 blur-[110px] dark:bg-cyan-500/[0.07]" />
      </div>

      <div className="shell">
        <SectionHeading
          eyebrow="Skills & Technologies"
          title="The tools I reach for every day."
          description="A frontend-first toolkit backed by enough backend, CMS and hosting knowledge to take a project from a Figma file to a live domain."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 60}>
              <div className="surface group relative h-full overflow-hidden p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40 hover:shadow-lg hover:shadow-cyan-500/5 sm:p-6">
                <div
                  aria-hidden="true"
                  className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-cyan-400/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                />
                <div className="relative">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-[15.5px] font-bold">{group.title}</h3>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-slate-400">
                      {group.skills.length} tools
                    </span>
                  </div>
                  <p className="mt-1 text-[12px] text-slate-500 dark:text-slate-400">{group.caption}</p>

                  <ul className="mt-4 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <li
                        key={skill.name}
                        className="flex items-center gap-2 rounded-lg border border-slate-200/80 bg-slate-50/70 px-2.5 py-1.5 text-[12px] font-medium text-slate-700 transition-colors duration-200 group-hover:border-slate-200 hover:bg-white dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:bg-white/[0.08]"
                      >
                        <TechIcon name={skill.icon} color={skill.color} className="h-4 w-4 shrink-0" />
                        {skill.name}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={100} className="mt-10 flex flex-col items-center gap-4 text-center">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.24em] text-slate-400">Also in my toolkit</p>
          <div className="flex flex-wrap justify-center gap-2">
            {extraSkills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-slate-200 bg-white/70 px-3.5 py-1.5 text-[12px] font-medium text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
              >
                {skill}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
