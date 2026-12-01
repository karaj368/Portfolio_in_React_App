import Reveal from './Reveal'
import TechIcon from './TechIcon'

const technologies = [
  { name: 'React.js', detail: 'Frontend UI', icon: 'react', color: '#61DAFB' },
  { name: 'Node.js', detail: 'Backend Runtime', icon: 'node', color: '#68A063' },
  { name: 'JavaScript', detail: 'ES6+ Development', icon: 'js', color: '#F7DF1E' },
  { name: 'HTML5', detail: 'Semantic Structure', icon: 'html', color: '#E34F26' },
  { name: 'CSS3', detail: 'Responsive Styling', icon: 'css', color: '#1572B6' },
  { name: 'Tailwind CSS', detail: 'Modern Styling', icon: 'tailwind', color: '#38BDF8' },
  { name: 'Bootstrap', detail: 'Responsive UI', icon: 'bootstrap', color: '#7952B3' },
  { name: 'PHP', detail: 'Server-Side Logic', icon: 'php', color: '#777BB4' },
  { name: 'MySQL', detail: 'Super Database', icon: 'mysql', color: '#5E8FC7' },
  { name: 'REST APIs', detail: 'API Integration', icon: 'api', color: '#0EA5E9' },
  { name: 'WordPress', detail: 'CMS Development', icon: 'wordpress', color: '#21759B' },
  { name: 'WooCommerce', detail: 'Storefronts', icon: 'woocommerce', color: '#96588A' },
  { name: 'E-Commerce', detail: 'Online Stores', icon: 'cart', color: '#F59E0B' },
  { name: 'Payment Gateway', detail: 'Secure Payments', icon: 'card', color: '#10B981' },
  { name: 'GitHub', detail: 'Version Control', icon: 'github', color: '#64748B' },
  { name: 'GitLab', detail: 'Team Repositories', icon: 'gitlab', color: '#FC6D26' },
  { name: 'Vercel', detail: 'Cloud Deploy', icon: 'vercel', color: '#111827' },
  { name: 'Server Handling', detail: 'Hosting & Deploy', icon: 'server', color: '#6366F1' },
  { name: 'Domain / DNS', detail: 'Domain Management', icon: 'server', color: '#0EA5E9' },
  { name: 'Claude AI', detail: 'AI Workflow', icon: 'claude', color: '#D97757' },
  { name: 'Gemini AI', detail: 'AI Workflow', icon: 'gemini', color: '#4285F4' },
  { name: 'ChatGPT', detail: 'AI-Assisted Coding', icon: 'openai', color: '#10A37F' },
  { name: 'Prompt Engineering', detail: 'AI Prompting', icon: 'sparkles', color: '#A855F7' },
  { name: 'SEO Optimization', detail: 'Search Visibility', icon: 'sparkles', color: '#10B981' },
  { name: 'Figma', detail: 'UI / UX Design', icon: 'figma', color: '#F24E1E' },
  { name: 'Photoshop', detail: 'Visual Assets', icon: 'photoshop', color: '#31A8FF' },
  { name: 'Canva', detail: 'Graphic Design', icon: 'canva', color: '#00C4CC' },
]

export default function TechMarquee() {
  return (
    <section className="border-y border-slate-200/70 bg-white py-16 dark:border-white/10 dark:bg-canvas-dark sm:py-20 lg:py-24">
      <div className="shell">
        <Reveal className="text-center">
          <p className="eyebrow">Core Technical Toolbox</p>
          <h2 className="mt-3 text-3xl leading-tight sm:text-4xl lg:text-[2.75rem]">
            Technologies &amp; Frameworks I Build With
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5 xl:grid-cols-7">
          {technologies.map((technology, index) => (
            <Reveal key={technology.name} delay={index * 35}>
              <article className="surface flex h-36 flex-col items-center justify-center rounded-[20px] px-3 text-center transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40 hover:shadow-lg hover:shadow-cyan-500/10 dark:hover:border-cyan-400/30 sm:h-40">
                <TechIcon
                  name={technology.icon}
                  color={technology.color}
                  className="h-11 w-11 sm:h-12 sm:w-12"
                />
                <h3 className="mt-3 text-[13px] sm:text-[15px]">{technology.name}</h3>
                <p className="mt-2 font-mono text-[9.5px] text-slate-500 dark:text-slate-400 sm:text-[11px]">
                  {technology.detail}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
