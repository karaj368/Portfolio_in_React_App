import { FiArrowRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { projects } from '../data/profile'
import ProjectCard from './ProjectCard'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function FeaturedWork() {
  const featured = projects.filter((project) => project.featured).slice(0, 6)

  return (
    <section className="relative py-20 sm:py-24 lg:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-16 h-64 w-[42rem] -translate-x-1/2 rounded-full bg-cyan-400/10 blur-[110px] dark:bg-cyan-500/[0.07]" />
      </div>

      <div className="shell">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            align="left"
            eyebrow="Featured Work"
            title="A few builds, live right now."
            description="University admissions portals, React web apps and large content platforms — all shipped and running in production."
          />
          <Reveal delay={80} className="shrink-0">
            <Link to="/projects" className="btn-ghost group">
             View All projects
              <FiArrowRight
                className="h-4 w-4 text-cyan-600 transition-transform duration-300 group-hover:translate-x-1 dark:text-cyan-400"
                aria-hidden="true"
              />
            </Link>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, index) => (
            <Reveal key={project.domain} delay={index * 70}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
