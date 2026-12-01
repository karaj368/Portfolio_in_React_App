export default function InnerPageHero({ eyebrow, title, highlight, description }) {
  return (
    <section className="relative overflow-hidden border-b border-slate-200/70 bg-white pt-24 pb-14 dark:border-white/10 dark:bg-canvas-dark sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20">
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-72 w-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/[0.08] blur-[110px] dark:bg-cyan-500/[0.06]"
      />
      <div className="shell relative text-center max-w-3xl mx-auto space-y-4">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-3 text-4xl leading-[1.08] sm:text-5xl lg:text-[2.75rem]">
          {title}{' '}
          {highlight ? (
            <span className="bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent dark:from-cyan-400 dark:via-sky-400 dark:to-indigo-400">
              {highlight}
            </span>
          ) : null}
        </h1>
        {description ? (
          <p className="mx-auto mt-5 max-w-3xl text-[15px] leading-relaxed text-slate-500 sm:text-[17px] dark:text-slate-400">
            {description}
          </p>
        ) : null}
      </div>
    </section>
  )
}
