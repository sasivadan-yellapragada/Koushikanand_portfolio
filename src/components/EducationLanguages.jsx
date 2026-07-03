import { BookOpen, Languages, MapPin } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const education = [
  {
    title: 'BBA',
    detail: 'Business and marketing foundation with a practical focus on brand thinking, operations, and campaign execution.',
    meta: 'Marketing · Operations · Branding',
  },
  {
    title: 'Video Editing & Motion Practice',
    detail: 'Hands-on post-production workflow across short-form, long-form, captions, color, sound, and motion graphics.',
    meta: 'Premiere Pro · After Effects · DaVinci Resolve',
  },
]

const languages = ['English', 'Telugu', 'Hindi']

function EducationLanguages() {
  const [ref, isVisible] = useScrollAnimation()

  return (
    <section id="education" className="relative mx-auto max-w-7xl px-6 py-32 md:px-10 md:py-40">
      <SectionHeading
        badge="Education"
        words={['Creative', 'thinking,', 'grounded', 'in', 'business.']}
        description="A mix of marketing, operations, and post-production practice helps every edit serve both the story and the objective behind it."
      />

      <div
        ref={ref}
        className="grid gap-4 lg:grid-cols-[1.5fr_1fr]"
        style={{
          opacity: isVisible ? 1 : 0,
          filter: isVisible ? 'blur(0px)' : 'blur(8px)',
          transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
          transition: 'opacity 700ms ease, filter 700ms ease, transform 700ms ease',
        }}
      >
        <div className="glass rounded-3xl p-8 md:p-10">
          <div className="mb-8 flex items-center gap-4">
            <div className="grid h-12 w-12 place-items-center rounded-2xl glass-strong text-[#4F8CFF]">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-2xl md:text-3xl font-semibold">Learning Path</h3>
              <p className="mt-1 text-sm text-white/50">Education and craft development</p>
            </div>
          </div>

          <div className="space-y-5">
            {education.map((item) => (
              <article key={item.title} className="border-t border-white/10 pt-5">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h4 className="font-display text-xl font-semibold">{item.title}</h4>
                  <span className="text-[10px] uppercase tracking-[0.24em] text-white/40">
                    {item.meta}
                  </span>
                </div>
                <p className="mt-3 max-w-3xl leading-relaxed text-white/65">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="grid gap-4">
          <div className="glass rounded-3xl p-8 md:p-10">
            <div className="mb-6 flex items-center gap-4">
              <div className="grid h-12 w-12 place-items-center rounded-2xl glass-strong text-[#4F8CFF]">
                <Languages className="h-5 w-5" />
              </div>
              <h3 className="font-display text-2xl font-semibold">Languages</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {languages.map((language) => (
                <span
                  key={language}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-white/75"
                >
                  {language}
                </span>
              ))}
            </div>
          </div>

          <div className="glass rounded-3xl p-8 md:p-10">
            <div className="mb-4 flex items-center gap-4">
              <div className="grid h-12 w-12 place-items-center rounded-2xl glass-strong text-[#4F8CFF]">
                <MapPin className="h-5 w-5" />
              </div>
              <h3 className="font-display text-2xl font-semibold">Based In</h3>
            </div>
            <p className="text-white/65">India · Available for remote video editing and content projects.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default EducationLanguages
