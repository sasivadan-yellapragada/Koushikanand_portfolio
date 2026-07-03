import SectionHeading from './SectionHeading'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const stats = [
  { value: '1.5', suffix: '+', label: 'Years Experience' },
  { value: '50', suffix: '+', label: 'Projects Delivered' },
  { value: '10', suffix: 'M+', label: 'Combined Views' },
]

const specializations = ['Storytelling', 'Motion Graphics', 'Retention Editing', 'Marketing Videos']

function About() {
  const [statsRef, statsVisible] = useScrollAnimation()
  const [tagsRef, tagsVisible] = useScrollAnimation()

  return (
    <section id="about" className="relative mx-auto max-w-7xl px-6 py-32 md:px-10 md:py-40">
      <SectionHeading
        badge="About"
        words={['Cinematic', 'storytelling.', 'Built', 'for', 'retention.']}
        description="Video Editor with 1.5 years of hands-on experience creating engaging short-form and long-form content. Skilled in storytelling, motion graphics, content ideation, color correction, captions, and marketing-focused video production."
      />

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3" ref={statsRef}>
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className="transition-all duration-700 ease-out"
            style={{
              transitionDelay: `${i * 100}ms`,
              opacity: statsVisible ? 1 : 0,
              filter: statsVisible ? 'blur(0px)' : 'blur(8px)',
              transform: statsVisible ? 'translateY(0)' : 'translateY(24px)',
            }}
          >
            <div className="glass rounded-3xl p-8 md:p-10 h-full">
              <div className="font-display text-5xl md:text-6xl font-semibold text-gradient">
                <span className="inline-flex items-baseline">
                  <span>{stat.value}</span>
                  <span>{stat.suffix}</span>
                </span>
              </div>
              <div className="mt-3 text-sm uppercase tracking-[0.2em] text-white/50">
                {stat.label}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Specializations */}
      <div
        ref={tagsRef}
        className="transition-all duration-700 ease-out delay-200"
        style={{
          opacity: tagsVisible ? 1 : 0,
          filter: tagsVisible ? 'blur(0px)' : 'blur(8px)',
          transform: tagsVisible ? 'translateY(0)' : 'translateY(24px)',
        }}
      >
        <div className="mt-12 flex flex-wrap gap-2.5">
          <span className="text-xs uppercase tracking-[0.2em] text-white/40 mr-3 self-center">
            Specialized in
          </span>
          {specializations.map((s) => (
            <span
              key={s}
              className="glass rounded-full px-4 py-2 text-sm text-white/80 transition hover:border-[#4F8CFF]/40 hover:text-white"
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
