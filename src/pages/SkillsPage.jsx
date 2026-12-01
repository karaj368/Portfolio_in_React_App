import InnerPageHero from '../components/InnerPageHero'
import PageMeta from '../components/PageMeta'
import Skills from '../components/Skills'
import SkillsValueSections from '../components/SkillsValueSections'

export default function SkillsPage() {
  return (
    <div>
      <PageMeta
        title="Skills & Technologies — Karaj Singh"
        description="The frontend, backend, CMS, hosting and AI tools Karaj Singh uses daily: React JS, JavaScript, Tailwind CSS, Node.js, PHP, MySQL, WordPress and WooCommerce."
      />
      <InnerPageHero
        eyebrow="Technical Toolkit"
        title="Skills &"
        highlight="Technologies"
        description="The frontend, backend, CMS and deployment tools I use to turn ideas into fast, production-ready websites."
      />
      <Skills />
      <SkillsValueSections />
    </div>
  )
}
