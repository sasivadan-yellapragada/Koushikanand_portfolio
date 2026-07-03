import { useScrollAnimation } from '../hooks/useScrollAnimation'

function SectionHeading({ badge, words, description }) {
  const [ref, isVisible] = useScrollAnimation()

  return (
    <div className="mb-14 md:mb-20 max-w-3xl" ref={ref}>
      <div
        className="transition-all duration-700 ease-out"
        style={{
          opacity: isVisible ? 1 : 0,
          filter: isVisible ? 'blur(0px)' : 'blur(8px)',
          transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
        }}
      >
        <div className="mb-4 inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-xs uppercase tracking-[0.2em] text-white/70">
          <span className="h-1.5 w-1.5 rounded-full bg-[#4F8CFF] shadow-[0_0_10px_#4F8CFF]"></span>
          {badge}
        </div>
      </div>
      <div className="flex flex-wrap text-4xl md:text-6xl lg:text-7xl font-semibold text-gradient leading-[1.05]">
        {words.map((word, i) => (
          <span key={i} className="overflow-hidden inline-block mr-[0.25em]">
            <span
              className="inline-block transition-transform duration-700 ease-out"
              style={{
                transitionDelay: `${i * 80}ms`,
                transform: isVisible ? 'translateY(0)' : 'translateY(110%)',
              }}
            >
              <span className="inline">{word}</span>
            </span>
          </span>
        ))}
      </div>
      {description && (
        <div
          className="transition-all duration-700 ease-out delay-300"
          style={{
            opacity: isVisible ? 1 : 0,
            filter: isVisible ? 'blur(0px)' : 'blur(8px)',
            transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
          }}
        >
          <p className="mt-6 text-base md:text-lg text-white/60 max-w-2xl leading-relaxed">
            {description}
          </p>
        </div>
      )}
    </div>
  )
}

export default SectionHeading
