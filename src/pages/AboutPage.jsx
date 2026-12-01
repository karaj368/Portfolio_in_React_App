import About from '../components/About'
import InnerPageHero from '../components/InnerPageHero'
import PageMeta from '../components/PageMeta'

export default function AboutPage() {
  return (
    <div>
      <PageMeta
        title="About — Karaj Singh"
        description="Frontend & React Developer with 4+ years across React, JavaScript, Tailwind CSS, WordPress and WooCommerce — building fast, responsive, pixel-perfect interfaces."
      />
      <InnerPageHero
        eyebrow="Get To Know Me"
        title="About"
        highlight="Karaj Singh"
        description="Frontend & React Developer dedicated to clean code, responsive interfaces and reliable digital experiences."
      />
      <About />
    </div>
  )
}
