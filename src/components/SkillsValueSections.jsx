import { FiCheckCircle, FiClock, FiCode, FiGlobe, FiHeart, FiLayers, FiSearch, FiTarget } from 'react-icons/fi'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const reasons = [
  {
    title: 'Clean & Maintainable',
    description:
      'Reusable components, semantic markup and clear code structure make projects easier to understand and maintain.',
    icon: FiLayers,
    color: 'text-cyan-600 ring-cyan-500/15 dark:text-cyan-400 dark:ring-cyan-400/20',
  },
  {
    title: 'Responsive by Design',
    description:
      'Interfaces are built to work smoothly across screen sizes, with careful attention to usability and accessibility.',
    icon: FiTarget,
    color: 'text-blue-600 ring-blue-500/15 dark:text-blue-400 dark:ring-blue-400/20',
  },
  {
    title: 'Performance & SEO Focus',
    description:
      'I focus on fast-loading pages, mobile usability and search-friendly implementation from the start.',
    icon: FiSearch,
    color: 'text-emerald-600 ring-emerald-500/15 dark:text-emerald-400 dark:ring-emerald-400/20',
  },
  {
    title: 'End-to-End Support',
    description:
      'From design handoff through development to deployment, hosting and domain or DNS updates.',
    icon: FiHeart,
    color: 'text-violet-600 ring-violet-500/15 dark:text-violet-400 dark:ring-violet-400/20',
  },
]

const stages = [
  {
    title: 'Discovery & Planning',
    description:
      'Clarify the project goals, audience, required features and priorities before deciding on a practical scope.',
    icon: FiTarget,
  },
  {
    title: 'UI/UX & Architecture',
    description:
      'Turn design references into responsive layouts and plan a clear page, component and content structure.',
    icon: FiLayers,
  },
  {
    title: 'Clean-Code Development',
    description:
      'Build and connect the interface with suitable frontend, CMS and API tools, keeping the code maintainable.',
    icon: FiCode,
  },
  {
    title: 'Quality & Optimization',
    description:
      'Review layouts across devices and browsers, then check accessibility, performance and SEO fundamentals.',
    icon: FiCheckCircle,
  },
  {
    title: 'Production Launch',
    description:
      'Deploy to the chosen host, verify the live site and handle relevant hosting, domain or DNS updates.',
    icon: FiGlobe,
  },
]

export default function SkillsValueSections() {
  return (
    <>
      <section className="relative py-8 sm:py-10">
        <div className="shell">
          <div className="surface mx-auto max-w-6xl rounded-[26px] p-5 sm:p-8 lg:p-10">
            <SectionHeading eyebrow="The Karaj Singh Advantage" title="Why Hire Me?" />
            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {reasons.map(({ title, description, icon: Icon, color }, index) => (
                <Reveal key={title} delay={index * 60}>
                  <article className="h-full rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 transition-colors hover:border-cyan-500/30 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-cyan-400/30 sm:p-5">
                    <span className={`grid h-9 w-9 place-items-center rounded-xl bg-white ring-1 dark:bg-white/[0.04] ${color}`}>
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="mt-3 text-[14px] font-bold">{title}</h3>
                    <p className="mt-2 text-[12px] leading-relaxed text-slate-500 dark:text-slate-400">
                      {description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-12 sm:py-16 lg:py-20">
        <div className="shell">
          <SectionHeading
            eyebrow="How I Work"
            title="5-Stage Development Lifecycle"
            description="A structured workflow ensures on-time delivery, crystal-clear communication, and zero surprises from kickoff to cloud launch."
          />
          <ol className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {stages.map(({ title, description, icon: Icon }, index) => (
              <Reveal key={title} delay={index * 55} as="li">
                <article className="surface h-full p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40 hover:shadow-lg hover:shadow-cyan-500/5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-2xl font-bold text-cyan-700/25 dark:text-cyan-300/30">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <Icon className="h-4 w-4 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 text-[14px] font-bold leading-snug">{title}</h3>
                  <p className="mt-2 text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
                    {description}
                  </p>
                </article>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
