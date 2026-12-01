import Reveal from './Reveal'

export default function SectionHeading({ eyebrow, title, description, align = 'center', className = '' }) {
  const alignment =
    align === 'left' ? 'text-left items-start' : 'text-center items-center mx-auto'

  return (
    <Reveal className={`flex max-w-3xl flex-col gap-4 ${alignment} ${className}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="text-3xl leading-[1.15] sm:text-4xl lg:text-[2.75rem]">{title}</h2>
      {description ? (
        <p className="max-w-2xl text-[15px] leading-relaxed text-slate-500 dark:text-slate-400">{description}</p>
      ) : null}
    </Reveal>
  )
}
