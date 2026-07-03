import { Play } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const instagramReels = [
  {
    href: 'https://www.instagram.com/reel/DYmqgeVT928/?igsh=eWxwd2I1ZDBib2xj',
    label: 'Reel 01',
  },
  {
    href: 'https://www.instagram.com/reel/DQ4JUbDE6sR/?igsh=YnZ1Y3pqaTAwMXV0',
    label: 'Reel 02',
  },
  {
    href: 'https://www.instagram.com/reel/DPf0-r7DjeQ/?igsh=MXhuY29pamZ5bW9hNA==',
    label: 'Reel 03',
  },
  {
    href: 'https://www.instagram.com/reel/DRWUZHaE_gL/?igsh=N3pzd3BjM2Z2MHcw',
    label: 'Reel 04',
  },
]

function ReelBlock({
  href,
  label,
  subtitle = '2026 · Reel',
  platform,
  duration,
  aspect = 'video',
  index = 0,
  isVisible,
}) {
  const aspectClass = aspect === 'portrait' ? 'aspect-[9/16]' : 'aspect-video'

  const content = (
    <div className={`relative ${aspectClass} w-full bg-[radial-gradient(circle_at_30%_30%,#1a2a4a,#0A0A0A_70%)]`}>
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='60' height='60'><circle cx='30' cy='30' r='1' fill='white' opacity='0.05'/></svg>")`,
        }}
      ></div>

      {platform && (
        <div className="absolute right-4 top-4 rounded-full border border-white/15 bg-black/45 px-3 py-1 text-[10px] uppercase tracking-[0.24em] text-white/70 backdrop-blur">
          {platform}
        </div>
      )}

      <div className="absolute inset-0 grid place-items-center">
        <div className="relative">
          <span className="absolute inset-0 rounded-full bg-[#4F8CFF]/40 blur-2xl animate-pulse"></span>
          <div
            className={`relative grid place-items-center rounded-full bg-white text-black transition-transform duration-500 group-hover:scale-110 ${
              aspect === 'portrait' ? 'h-16 w-16 md:h-20 md:w-20' : 'h-24 w-24 md:h-32 md:w-32'
            }`}
          >
            <Play
              className={`fill-current translate-x-0.5 ${
                aspect === 'portrait' ? 'h-6 w-6 md:h-7 md:w-7' : 'h-8 w-8 md:h-10 md:w-10'
              }`}
            />
          </div>
        </div>
      </div>

      <div
        className={`absolute flex items-end justify-between ${
          aspect === 'portrait' ? 'bottom-4 left-4 right-4' : 'bottom-6 left-6 right-6'
        }`}
      >
        <div>
          <div className="text-[10px] uppercase tracking-[0.3em] text-white/50">{subtitle}</div>
          <div className={`mt-1 font-display ${aspect === 'portrait' ? 'text-lg md:text-xl' : 'text-2xl md:text-3xl'}`}>
            {label}
          </div>
        </div>
        {duration && <div className="text-xs text-white/50">{duration}</div>}
      </div>
    </div>
  )

  const block = (
    <div
      className="group relative overflow-hidden rounded-3xl glass-strong transition-all duration-700 hover:-translate-y-1 hover:border-[#4F8CFF]/35"
      style={{
        opacity: isVisible ? 1 : 0,
        filter: isVisible ? 'blur(0px)' : 'blur(8px)',
        transform: isVisible ? 'none' : 'translateY(24px)',
        transitionDelay: `${index * 80}ms`,
      }}
    >
      {href ? (
        <a href={href} target="_blank" rel="noreferrer" className="relative block w-full" aria-label={`Open ${label} on Instagram`}>
          {content}
        </a>
      ) : (
        <button className="relative block w-full">{content}</button>
      )}
    </div>
  )

  return block
}

function Reel() {
  const [ref, isVisible] = useScrollAnimation()

  return (
    <section id="reel" className="relative mx-auto max-w-7xl px-6 py-32 md:px-10 md:py-40">
      <SectionHeading
        badge="Demo Reel"
        words={['A', 'minute', 'inside', 'the', 'craft.']}
        description="Sound-designed, color-graded and cut for feel. Best experienced with sound on."
      />

      <div
        ref={ref}
        className="space-y-6 transition-all duration-700 ease-out"
        style={{
          opacity: isVisible ? 1 : 0,
          filter: isVisible ? 'blur(0px)' : 'blur(8px)',
          transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
        }}
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {instagramReels.map((reel, i) => (
            <ReelBlock
              key={reel.href}
              href={reel.href}
              label={reel.label}
              subtitle="Instagram · Reel"
              platform="Instagram"
              aspect="portrait"
              index={i}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Reel
