import { FiAward, FiBookOpen, FiGlobe } from 'react-icons/fi'
import { education, languages } from '../data/profile'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Education() {
  return (
    <section id="education" className="relative py-20 sm:py-24 lg:py-28">
      <div className="shell">
        <SectionHeading
          align="left"
          eyebrow="Education"
          title="A technical foundation, built on practice."
          description="Formal study in computer applications and the arts, paired with four years of hands-on production work."
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-[1.55fr_1fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            {education.map((item, index) => (
              <Reveal key={item.degree} delay={index * 70}>
                <div className="surface group flex h-full flex-col p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40 sm:p-6">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-cyan-500/15 to-blue-500/10 text-cyan-600 ring-1 ring-cyan-500/15 dark:text-cyan-400 dark:ring-cyan-400/20">
                    {index === 0 ? <FiBookOpen className="h-[18px] w-[18px]" /> : <FiAward className="h-[18px] w-[18px]" />}
                  </span>
                  <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">{item.period}</p>
                  <h3 className="mt-1.5 text-[15.5px] leading-snug font-bold">{item.degree}</h3>
                  <p className="mt-1 text-[13px] font-semibold text-cyan-700 dark:text-cyan-400">{item.school}</p>
                  <p className="mt-1 text-[12px] text-slate-400">{item.location}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={140}>
            <div className="surface h-full p-5 sm:p-6">
              <div className="flex items-center gap-2.5">
                <FiGlobe className="h-4 w-4 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                <h3 className="text-[15px] font-bold">Languages</h3>
              </div>
              <ul className="mt-5 space-y-4">
                {languages.map((language) => (
                  <li key={language.name}>
                    <div className="flex items-baseline justify-between text-[13px]">
                      <span className="font-semibold text-slate-700 dark:text-slate-200">{language.name}</span>
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-slate-400">
                        {language.level}
                      </span>
                    </div>
                    <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 ${
                          language.level === 'Native' ? 'w-full' : 'w-3/5'
                        }`}
                      />
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-slate-100 pt-4 text-[12px] leading-relaxed text-slate-500 dark:border-white/10 dark:text-slate-400">
                Comfortable working with distributed teams and communicating clearly in writing.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
