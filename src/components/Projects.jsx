import { useState } from 'react'
import { projects } from '../data/profile'
import ProjectCard from './ProjectCard'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Projects() {
  const categories = ['All', ...new Set(projects.map((project) => project.category))]
  const [activeCategory, setActiveCategory] = useState('All')
  const filteredProjects =
    activeCategory === 'All' ? projects : projects.filter((project) => project.category === activeCategory)

  return (
    <section id="projects" className="relative py-20 sm:py-24 lg:py-28">
      <div className="shell">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            align="left"
            eyebrow="Key Projects"
            title="Work grouped by category."
            description="Browse a selection of live university, e-commerce, business and web application projects."
          />
        </div>

        <div className="mt-8 flex flex-col items-center">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex max-w-full flex-wrap justify-center gap-2"
          >
            {categories.map((category) => {
              const isActive = activeCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full border px-4 py-2 text-[12px] font-semibold transition-all duration-200 ${
                    isActive
                      ? 'border-transparent bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md shadow-cyan-600/20'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-cyan-500/40 hover:text-cyan-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:text-cyan-300'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>
          <p className="mt-4 font-mono text-[11px] text-slate-500 dark:text-slate-400" aria-live="polite">
            Showing <span className="font-semibold text-slate-700 dark:text-slate-200">{filteredProjects.length}</span>{' '}
            of {projects.length} projects
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <Reveal key={project.domain} delay={(index % 3) * 70}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
