import InnerPageHero from '../components/InnerPageHero'
import PageMeta from '../components/PageMeta'
import Projects from '../components/Projects'

export default function ProjectsPage() {
  return (
    <div>
      <PageMeta
        title="Projects — Karaj Singh"
        description="University portals, React web apps, e-commerce storefronts, healthcare and travel websites built by Karaj Singh — every project links to the live site."
      />
      <InnerPageHero
        eyebrow="Selected Work"
        title="Featured"
        highlight="Projects"
        description="University portals, React applications and e-commerce websites built for real users and live production."
      />
      <Projects />
    </div>
  )
}
