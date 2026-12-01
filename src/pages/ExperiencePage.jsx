import Experience from '../components/Experience'
import PageMeta from '../components/PageMeta'

export default function ExperiencePage() {
  return (
    <div className="pt-24 sm:pt-28">
      <PageMeta
        title="Work Experience — Karaj Singh"
        description="Four years of frontend and React development across Shobhit University, BlueMile Digital, Collationhub and TIS India."
      />
      <Experience />
    </div>
  )
}
