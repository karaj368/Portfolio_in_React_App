import { FiCpu, FiLayers, FiTarget, FiZap, FiGlobe } from 'react-icons/fi'
import { highlights } from '../data/profile'
import Reveal from './Reveal'

const iconMap = {
  zap: FiZap,
  target: FiTarget,
  layers: FiLayers,
  sparkles: FiCpu,
  globe: FiGlobe,
}

export default function KeyHighlights() {
  return (
    <section className="bg-white py-16 text-slate-700 transition-colors duration-500 dark:bg-canvas-dark dark:text-slate-300 sm:py-20 lg:py-24">
      <div className="shell">
        <Reveal className="flex max-w-3xl flex-col items-start gap-4">
          <p className="text-[12px] font-bold uppercase tracking-[0.22em] text-blue-600 dark:text-cyan-400">
            Key Highlights
          </p>
          <h2 className="text-4xl leading-[1.12] text-slate-950 dark:text-white sm:text-[48px]">
            What Sets Me Apart
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:mt-12">
          {highlights.map(({ title, description, icon }, index) => {
            const Icon = iconMap[icon]
            return (
              <Reveal key={title} delay={index * 70}>
                <article className="h-full min-h-[200px] rounded-[14px] border border-slate-200/90 bg-white px-6 py-7 shadow-[0_2px_5px_rgba(15,23,42,0.02)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg hover:shadow-slate-200/70 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none dark:hover:border-cyan-400/30 dark:hover:shadow-cyan-500/5 sm:px-6 sm:py-8">
                  <span className="grid h-12 w-12 place-items-center rounded-[10px] bg-slate-50 text-blue-600 dark:bg-cyan-400/[0.08] dark:text-cyan-400">
                    <Icon className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-[20px] font-bold text-slate-950 dark:text-white">{title}</h3>
                  <p className="mt-3 text-[15px] leading-[1.8] text-slate-500 dark:text-slate-400">
                    {description}
                  </p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
