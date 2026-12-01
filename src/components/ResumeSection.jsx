import { FiArrowUpRight, FiCheckCircle, FiDownload, FiFileText } from 'react-icons/fi'
import { profile } from '../data/profile'
import Reveal from './Reveal'

const points = ['Full work history and dates', 'Complete technical skill set', 'Education and languages']

export default function ResumeSection() {
  return (
    <section id="resume" className="relative py-8 sm:py-10">
      <div className="shell">
        <Reveal>
          <div className="relative overflow-hidden rounded-[1.75rem] border border-slate-200/80 bg-gradient-to-br from-slate-900 via-[#0b1730] to-slate-900 p-7 shadow-2xl shadow-slate-900/20 sm:p-10 lg:p-12 dark:border-white/10">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <div className="absolute -left-20 -top-24 h-64 w-64 rounded-full bg-cyan-500/25 blur-[90px]" />
              <div className="absolute -bottom-28 right-0 h-72 w-72 rounded-full bg-indigo-500/25 blur-[100px]" />
              <div className="absolute inset-0 bg-grid opacity-[0.13]" />
            </div>

            <div className="relative grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.3em] text-cyan-300">Resume</p>
                <h2 className="mt-3 max-w-xl text-2xl leading-tight text-white sm:text-3xl lg:text-[2.15rem]">
                  The full story, in one PDF.
                </h2>
                <p className="mt-3 max-w-lg text-[14px] leading-relaxed text-slate-300">
                  Four roles, seventeen live projects, and the complete toolkit — formatted for recruiters and hiring
                  managers who want the details in a single download.
                </p>

                <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                  {points.map((point) => (
                    <li key={point} className="flex items-center gap-2 text-[12.5px] text-slate-300">
                      <FiCheckCircle className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-3">
                <a
                  href={profile.resume}
                  download="Karaj-Singh-Resume.pdf"
                  className="group flex items-center justify-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-slate-900 shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-cyan-50 hover:shadow-xl"
                >
                  <FiDownload className="h-4 w-4 text-cyan-600 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />
                  Download Resume
                </a>
                <a
                  href={profile.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/5"
                >
                  <FiFileText className="h-4 w-4" aria-hidden="true" />
                  View in browser
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="mt-1 inline-flex items-center justify-center gap-1.5 text-[12.5px] font-medium text-slate-300 transition-colors hover:text-white"
                >
                  Or email me directly
                  <FiArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
