import FeaturedWork from '../components/FeaturedWork'
import Hero from '../components/Hero'
import PageMeta from '../components/PageMeta'
import ResumeSection from '../components/ResumeSection'
import TechMarquee from '../components/TechMarquee'
import SkillsValueSections from '../components/SkillsValueSections'
import KeyHighlights from '../components/KeyHighlights'
import { profile } from '../data/profile'

export default function Home() {
  return (
    <>
      <PageMeta
        title={`${profile.name} — ${profile.role}`}
        description="Karaj Singh is a Frontend & React Developer with 4+ years of experience building high-performance, responsive web applications, e-commerce platforms and university portals."
      />
      <Hero />
      <TechMarquee />
      <FeaturedWork />
      <SkillsValueSections />
      <KeyHighlights />
      <ResumeSection />
    </>
  )
}
