import SectionHeading from './SectionHeading'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const experiences = [
  {
    company: 'Isha Foundation',
    current: true,
    period: 'March 2025 — Present',
    role: 'Video Editor & Social Media Marketer',
    bullets: [
      'Edited short-form and long-form videos across brand campaigns.',
      'Created promotional videos, reels, trailers and marketing campaigns.',
      'Produced motion graphics and captions for retention-focused edits.',
      'Collaborated with branding and marketing teams end-to-end.',
      'Managed multiple projects while meeting tight deadlines.',
    ],
  },
  {
    company: 'Bhookr',
    current: false,
    period: 'May 2023 — November 2023',
    role: 'Marketing & Operations Partner',
    bullets: [
      'Managed digital marketing campaigns across channels.',
      'Assisted with content production and creative direction.',
      'Worked with cross-functional teams on go-to-market.',
      'Supported branding and business growth initiatives.',
    ],
  },
]

function Experience() {
  return (
    <section id="experience" className="relative mx-auto max-w-7xl px-6 py-32 md:px-10 md:py-40">
      <SectionHeading
        badge="Experience"
        words={['A', 'trajectory', 'of', 'craft.']}
      />

      <div className="relative pl-6 md:pl-10">
        {/* Timeline line */}
        <div className="absolute left-2 md:left-4 top-2 bottom-2 w-px bg-gradient-to-b from-[#4F8CFF]/60 via-white/10 to-transparent"></div>

        <div className="space-y-14">
          {experiences.map((exp, i) => (
            <ExperienceCard key={exp.company} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ExperienceCard({ exp, index }) {
  const [ref, isVisible] = useScrollAnimation()

  return (
    <div
      ref={ref}
      className="transition-all duration-700 ease-out"
      style={{
        transitionDelay: `${index * 150}ms`,
        opacity: isVisible ? 1 : 0,
        filter: isVisible ? 'blur(0px)' : 'blur(8px)',
        transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
      }}
    >
      <div className="relative">
        {/* Timeline dot */}
        <span
          className="absolute -left-[26px] md:-left-[38px] top-2 h-3 w-3 rounded-full bg-[#4F8CFF] shadow-[0_0_20px_#4F8CFF] transition-transform duration-500"
          style={{ transform: isVisible ? 'scale(1)' : 'scale(0)' }}
        ></span>

        <div className="glass rounded-3xl p-8 md:p-10">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h3 className="font-display text-2xl md:text-3xl font-semibold">
              {exp.company}
              {exp.current && (
                <span className="ml-3 align-middle inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 border border-emerald-400/20 px-2.5 py-0.5 text-[10px] uppercase tracking-widest text-emerald-300">
                  Current
                </span>
              )}
            </h3>
            <span className="text-xs uppercase tracking-[0.2em] text-white/40">
              {exp.period}
            </span>
          </div>
          <p className="mt-1 text-white/70">{exp.role}</p>
          <ul className="mt-6 space-y-3">
            {exp.bullets.map((bullet, j) => (
              <li key={j} className="flex gap-3 text-white/70 leading-relaxed">
                <span className="mt-2 h-1 w-1 flex-none rounded-full bg-[#4F8CFF]"></span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Experience
