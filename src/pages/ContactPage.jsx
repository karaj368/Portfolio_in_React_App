import Contact from '../components/Contact'
import InnerPageHero from '../components/InnerPageHero'
import PageMeta from '../components/PageMeta'

export default function ContactPage() {
  return (
    <div>
      <PageMeta
        title="Contact — Karaj Singh"
        description="Get in touch with Karaj Singh, Frontend & React Developer — available for frontend and React roles, freelance builds and long-term collaborations."
      />
      <InnerPageHero
        eyebrow="Let&apos;s Connect"
        title="Let's build something"
        highlight="that works well."
        description="Open to frontend and React roles, freelance builds and long-term collaborations. Whether it's a new interface or an existing one that needs work, I'd like to hear about it."
      />
      
      <Contact />
    </div>
  )
}
