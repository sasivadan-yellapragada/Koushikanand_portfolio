import { Film, Wand2, Megaphone, Users } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const skillCategories = [
  {
    icon: Film,
    title: 'Video Editing',
    tags: ['Short-form Editing', 'Long-form Editing', 'Retention Editing', 'Documentary Editing', 'Podcast Editing', 'Trailer Editing'],
  },
  {
    icon: Wand2,
    title: 'Post Production',
    tags: ['Motion Graphics', 'Color Correction', 'Audio Editing', 'Captions', 'Text-based Editing', 'Infographics', 'Sound Design'],
  },
  {
    icon: Megaphone,
    title: 'Content & Marketing',
    tags: ['Content Ideation', 'Reel Script Writing', 'Storytelling', 'Branding', 'Social Media Marketing', 'Audience Retention'],
  },
  {
    icon: Users,
    title: 'Soft Skills',
    tags: ['Team Collaboration', 'Communication', 'Deadline Management', 'Time Management', 'Creative Problem Solving'],
  },
]

const software = [
  'Premiere Pro', 'After Effects', 'Gemini', 'Storyboarding through AI', 'Canva', 'Filmora',
]

function Skills() {
  const [softwareRef, softwareVisible] = useScrollAnimation()

  return (
    <section id="skills" className="relative mx-auto max-w-7xl px-6 py-32 md:px-10 md:py-40">
      <SectionHeading
        badge="Skills"
        words={['Built', 'for', 'every', 'frame', 'of', 'the', 'workflow.']}
      />

      <div className="grid gap-4 md:grid-cols-2">
        {skillCategories.map((cat, i) => (
          <SkillCard key={cat.title} category={cat} index={i} />
        ))}
      </div>

      {/* Software */}
      <div
        ref={softwareRef}
        className="transition-all duration-700 ease-out"
        style={{
          opacity: softwareVisible ? 1 : 0,
          filter: softwareVisible ? 'blur(0px)' : 'blur(8px)',
          transform: softwareVisible ? 'translateY(0)' : 'translateY(24px)',
        }}
      >
        <div className="mt-16">
          <div className="mb-6 flex items-end justify-between">
            <h3 className="font-display text-2xl md:text-3xl font-semibold">Software</h3>
            <span className="text-xs uppercase tracking-[0.2em] text-white/40">Daily drivers</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {software.map((s) => (
              <div
                key={s}
                className="glass rounded-2xl px-4 py-5 text-center text-sm text-white/85 transition hover:-translate-y-1 hover:border-[#4F8CFF]/40"
              >
                {s}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function SkillCard({ category, index }) {
  const [ref, isVisible] = useScrollAnimation()
  const Icon = category.icon

  return (
    <div
      ref={ref}
      className="transition-all duration-700 ease-out"
      style={{
        transitionDelay: `${index * 100}ms`,
        opacity: isVisible ? 1 : 0,
        filter: isVisible ? 'blur(0px)' : 'blur(8px)',
        transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
      }}
    >
      <div className="group relative overflow-hidden rounded-3xl glass p-8 md:p-10 h-full transition-all duration-500 hover:-translate-y-1 hover:border-[#4F8CFF]/30">
        {/* Hover glow */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#4F8CFF]/10 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>

        <div className="flex items-center gap-4">
          <div className="grid h-12 w-12 place-items-center rounded-2xl glass-strong text-[#4F8CFF]">
            <Icon className="h-5 w-5" />
          </div>
          <h3 className="font-display text-xl md:text-2xl font-semibold">{category.title}</h3>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {category.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-white/75"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Skills
