import { FiArrowUpRight, FiExternalLink } from 'react-icons/fi'
import { projectImages } from '../assets/images'

export default function ProjectCard({ project }) {
  const image = projectImages[project.domain]

  return (
    <article className="surface group flex h-full flex-col overflow-hidden transition-all duration-500 hover:-translate-y-1.5 hover:border-cyan-500/40 hover:shadow-xl hover:shadow-cyan-500/10">
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${project.title} live site`}
        className="relative block aspect-[16/10] w-full overflow-hidden border-b border-slate-200/80 bg-slate-900 outline-offset-4 dark:border-white/10"
      >
        <img
          src={image}
          alt={`${project.title} website preview`}
          width="1200"
          height="750"
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
        />

        <span className="absolute inset-x-0 top-0 flex items-center gap-1.5 border-b border-white/15 bg-black/25 px-3.5 py-2.5 backdrop-blur-sm">
          <span className="h-2 w-2 rounded-full bg-white/60" />
          <span className="h-2 w-2 rounded-full bg-white/45" />
          <span className="h-2 w-2 rounded-full bg-white/30" />
          <span className="ml-2 flex-1 truncate rounded-md bg-black/30 px-2.5 py-1 font-mono text-[9.5px] text-white/85">
            {project.domain}
          </span>
        </span>

        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 font-mono text-[9.5px] font-semibold text-slate-900 opacity-0 transition-all duration-300 group-hover:opacity-100">
          Visit site <FiArrowUpRight className="h-3 w-3" aria-hidden="true" />
        </span>
      </a>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-cyan-700 dark:text-cyan-400">
              {project.category}
            </p>
            <h3 className="mt-1.5 text-[15.5px] leading-snug font-bold transition-colors group-hover:text-cyan-700 dark:group-hover:text-cyan-300">
              <a href={project.url} target="_blank" rel="noopener noreferrer">
                {project.title}
              </a>
            </h3>
          </div>
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${project.title}`}
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-slate-200 text-slate-500 transition-all duration-300 group-hover:border-cyan-500/50 group-hover:bg-cyan-50 group-hover:text-cyan-600 dark:border-white/10 dark:text-slate-400 dark:group-hover:bg-cyan-400/10 dark:group-hover:text-cyan-300"
          >
            <FiExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <p className="mt-3 text-[13px] leading-relaxed text-slate-500 dark:text-slate-400">{project.description}</p>

        <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
          {project.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}
