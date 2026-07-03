import { ArrowUpRight, Play, Download, Mail } from 'lucide-react'
import { useEffect, useState } from 'react'

function Hero() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100)
    return () => clearTimeout(t)
  }, [])

  return (
    <section id="top" className="relative min-h-[100svh] w-full overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 -z-10">
        <div className="h-full w-full bg-[radial-gradient(ellipse_at_top,_#1a2a4a_0%,_#0A0A0A_60%)]"></div>
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_rgba(10,10,10,0.6)_70%,_#0A0A0A_100%)]"></div>
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#0A0A0A]"></div>
      </div>

      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-6 pb-16 pt-32 md:px-10 md:pb-24">
        {/* Available badge */}
        <div
          className="mb-8 inline-flex w-fit items-center gap-2.5 rounded-full glass px-3.5 py-1.5 text-xs uppercase tracking-[0.2em] text-white/80 transition-all duration-700"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'none' : 'translateY(20px)',
          }}
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400"></span>
          </span>
          Available for new projects · 2026
        </div>

        {/* Name */}
        <div className="mb-6 overflow-hidden">
          <h1
            className="font-display text-[clamp(2.5rem,8vw,7.5rem)] font-semibold leading-[0.95] tracking-[-0.03em] text-gradient transition-transform duration-700"
            style={{ transform: loaded ? 'none' : 'translateY(100%)' }}
          >
            Yellapragada
          </h1>
        </div>

        <div className="mb-10 flex items-end justify-between overflow-hidden">
          <h1
            className="font-display text-[clamp(2.5rem,8vw,7.5rem)] font-semibold leading-[0.95] tracking-[-0.03em] text-gradient transition-transform duration-700 delay-100"
            style={{ transform: loaded ? 'none' : 'translateY(100%)' }}
          >
            Koushikanand<span className="text-[#4F8CFF]">.</span>
          </h1>
        </div>

        {/* Subtitle and description */}
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div
            className="md:col-span-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm md:text-base text-white/70 transition-all duration-700 delay-200"
            style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? 'none' : 'translateY(20px)',
            }}
          >
            <span>Video Editor</span>
            <span className="h-1 w-1 rounded-full bg-white/30"></span>
            <span>Motion Graphics</span>
            <span className="h-1 w-1 rounded-full bg-white/30"></span>
            <span>Content Creator</span>
          </div>
          <p
            className="md:col-span-6 max-w-xl text-base leading-relaxed text-white/60 transition-all duration-700 delay-300"
            style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? 'none' : 'translateY(20px)',
            }}
          >
            Crafting engaging short-form and long-form stories for brands and studios — motion, color, captions, and marketing-focused edits delivered on tight deadlines.
          </p>
        </div>

        {/* CTA Buttons */}
        <div
          className="mt-12 flex flex-wrap gap-3 transition-all duration-700 delay-500"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'none' : 'translateY(20px)',
          }}
        >
          <a href="#work" className="inline-flex">
            <button className="relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium tracking-wide transition-colors bg-white text-black hover:bg-white/90">
              <span className="flex items-center gap-2">
                View Portfolio <ArrowUpRight className="h-4 w-4" />
              </span>
            </button>
          </a>

          <a href="#reel" className="inline-flex">
            <button className="relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium tracking-wide transition-colors bg-[#4F8CFF] text-white hover:bg-[#3d7bff] electric-glow">
              <span className="flex items-center gap-2">
                <Play className="h-4 w-4 fill-current" />
                Watch Demo Reel
              </span>
            </button>
          </a>

          <a href="/resume.pdf" className="inline-flex">
            <button className="relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium tracking-wide transition-colors border border-white/15 text-white hover:bg-white/5 backdrop-blur-xl">
              <span className="flex items-center gap-2">
                <Download className="h-4 w-4" />
                Resume
              </span>
            </button>
          </a>

          <a href="#contact" className="inline-flex">
            <button className="relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium tracking-wide transition-colors border border-white/15 text-white hover:bg-white/5 backdrop-blur-xl">
              <span className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                Contact
              </span>
            </button>
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.3em] text-white/40">
        Scroll
      </div>
    </section>
  )
}

export default Hero
