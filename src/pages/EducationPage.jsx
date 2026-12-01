import Education from '../components/Education'
import PageMeta from '../components/PageMeta'
import ResumeSection from '../components/ResumeSection'

export default function EducationPage() {
  return (
    <div className="pt-24 sm:pt-28">
      <PageMeta
        title="Education & Resume — Karaj Singh"
        description="Education, languages and the downloadable resume of Karaj Singh — Master of Arts from Panjab University and a Diploma in Computer Application."
      />
      <Education />
      <ResumeSection />
    </div>
  )
}
