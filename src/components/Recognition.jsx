import { Trophy, Target } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const awards = [
  {
    icon: Trophy,
    tier: 'National Winner',
    title: 'MICA Ahmedabad',
    subtitle: 'Business Case Competition',
    detail: '1st among 10,000+ Teams',
  },
  {
    icon: Target,
    tier: 'Runner-up',
    title: 'IMT Hyderabad',
    subtitle: 'Video Ad Campaign Competition',
    detail: 'National Finals',
  },
]

function Recognition() {
  return (
    <section className="relative mx-auto max-w-7xl px-6 py-32 md:px-10 md:py-40">
      <SectionHeading
        badge="Recognition"
        words={['Awards', '&', 'accolades.']}
      />

      <div className="grid gap-4 md:grid-cols-2">
        {awards.map((award, i) => (
          <AwardCard key={award.title} award={award} index={i} />
        ))}
      </div>
    </section>
  )
}

function AwardCard({ award, index }) {
  const [ref, isVisible] = useScrollAnimation()
  const Icon = award.icon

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
      <div className="group relative overflow-hidden rounded-3xl glass p-8 md:p-10 h-full transition-all duration-500 hover:-translate-y-1">
        {/* Hover glow */}
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#4F8CFF]/15 blur-3xl opacity-40 group-hover:opacity-100 transition duration-700"></div>

        <div className="flex items-start gap-5">
          <div className="grid h-14 w-14 place-items-center rounded-2xl glass-strong text-[#4F8CFF]">
            <Icon className="h-6 w-6" />
          </div>
          <div className="flex-1">
            <div className="text-[10px] uppercase tracking-[0.3em] text-[#4F8CFF]">
              {award.tier}
            </div>
            <h3 className="mt-2 font-display text-2xl md:text-3xl font-semibold">
              {award.title}
            </h3>
            <p className="mt-1 text-white/70">{award.subtitle}</p>
            <p className="mt-4 text-sm text-white/50">{award.detail}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Recognition
