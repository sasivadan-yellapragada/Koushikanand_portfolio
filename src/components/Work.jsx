import { useState } from 'react'
import { ArrowUpRight, Play } from 'lucide-react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const categories = [
  'All',
  'Documentary Style',
  'AI Storyboarding & Animation',
  'Long-Form Style',
  'Podcast',
]

const projects = [
  {
    title: 'AI Storyboarding & Animation',
    videoTitle: 'Take This Simple Step for a Great 2026 | Sadhguru',
    description: 'High-retention storytelling powered by AI-generated storyboards, custom motion graphics, and dynamic visual pacing.',
    category: 'AI Storyboarding & Animation',
    tools: 'After Effects · Premiere Pro · AI Tools',
    href: 'https://youtu.be/i2l3-kOpU18?si=lZ1RZm6-E6eygNlE',
    thumbnail: 'https://i.ytimg.com/vi/i2l3-kOpU18/hqdefault.jpg',
    featured: true,
  },
  {
    title: 'Documentary Cut',
    videoTitle: 'Everything You Thought About Tantra is Wrong | Sadhguru',
    description: 'Documentary-style cut focusing on immersive storytelling pacing, multi-cam narrative flow, and polished cinematic B-roll integration.',
    category: 'Documentary Style',
    tools: 'Premiere Pro · Flow · Gemini · Photoshop',
    href: 'https://youtu.be/cmXK8VscjBY?si=zIsSNdMCu5NDBf_W',
    thumbnail: 'https://i.ytimg.com/vi/cmXK8VscjBY/hqdefault.jpg',
  },
  {
    title: 'Signature Long Form Edit',
    videoTitle: 'Alia Bhatt Asks Sadhguru About Parenting & Fear of Failure | 4K UHD',
    description: 'Documentary-style conversational edit with layered storytelling and premium pacing.',
    category: 'Long-Form Style',
    tools: 'Premiere Pro · After Effects',
    href: 'https://youtu.be/p56ljbChjeg?si=etkjLgdtHLdW9Sov',
    thumbnail: 'https://i.ytimg.com/vi/p56ljbChjeg/hqdefault.jpg',
  },
  {
    title: 'Podcast Episode Edit',
    videoTitle: 'Sadhguru 360 - Ep #1: Did Ancient Mystics Know More Than Modern Scientists? | 4K UHD',
    description: 'AI-assisted storyboarding and animation-led sequencing for an immersive episode format.',
    category: 'Podcast',
    tools: 'Storyboarding · Animation · Motion',
    href: 'https://youtu.be/vkow6IyuaVo?si=eizbZAOapnsFZiSW',
    thumbnail: 'https://i.ytimg.com/vi/vkow6IyuaVo/hqdefault.jpg',
  },
]

function Work() {
  const [active, setActive] = useState('All')
  const [filtersRef, filtersVisible] = useScrollAnimation()

  const filtered = active === 'All' ? projects : projects.filter((p) => p.category === active)

  return (
    <section id="work" className="relative mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
      <div className="mb-10 max-w-3xl">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-xs uppercase tracking-[0.2em] text-white/70">
          <span className="h-1.5 w-1.5 rounded-full bg-[#4F8CFF] shadow-[0_0_10px_#4F8CFF]"></span>
          Selected Work
        </div>
        <h2 className="font-display text-4xl font-semibold leading-tight text-gradient md:text-6xl">
          Published edits ready to watch.
        </h2>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/60 md:text-lg">
          A focused selection of YouTube work. Each card opens the original video directly.
        </p>
      </div>

      {/* Filter buttons */}
      <div
        ref={filtersRef}
        className="transition-all duration-700 ease-out"
        style={{
          opacity: filtersVisible ? 1 : 0,
          filter: filtersVisible ? 'blur(0px)' : 'blur(8px)',
          transform: filtersVisible ? 'translateY(0)' : 'translateY(24px)',
        }}
      >
        <div className="mb-10 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`rounded-full px-4 py-2 text-sm transition backdrop-blur ${active === cat
                ? 'bg-white text-black'
                : 'glass text-white/70 hover:text-white'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Project Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project, i) => (
          <ProjectCard key={project.href} project={project} index={i} />
        ))}
      </div>
    </section>
  )
}

function ProjectCard({ project, index }) {
  const [ref, isVisible] = useScrollAnimation(0.1)

  return (
    <a
      ref={ref}
      href={project.href}
      target="_blank"
      rel="noreferrer"
      aria-label={`Open ${project.title} on YouTube`}
      className={`group relative overflow-hidden rounded-3xl glass text-left transition-all duration-700 hover:-translate-y-1 hover:border-[#4F8CFF]/35 ${project.featured && index === 0 ? 'lg:col-span-2' : ''
        }`}
      style={{
        opacity: isVisible ? 1 : 0,
        filter: isVisible ? 'blur(0px)' : 'blur(8px)',
        transform: isVisible ? 'none' : 'translateY(24px)',
        transitionDelay: `${index * 80}ms`,
      }}
    >
      <div className="flex h-full flex-col overflow-hidden bg-[#101010]">
        <div className={`relative w-full overflow-hidden ${project.featured && index === 0 ? 'aspect-video' : 'aspect-[16/11]'}`}>
          <img
            src={project.thumbnail}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(79,140,255,0.16),transparent_45%)]"></div>

          <div className="absolute left-4 top-4 rounded-full bg-black/45 px-3 py-1 text-[10px] uppercase tracking-[0.24em] text-white/80 backdrop-blur">
            {project.category}
          </div>

          <div className="absolute right-4 top-4 rounded-full border border-white/15 bg-black/45 px-3 py-1 text-[10px] uppercase tracking-[0.24em] text-white/70 backdrop-blur">
            YouTube
          </div>

          <div className="absolute inset-0 grid place-items-center opacity-0 transition duration-500 group-hover:opacity-100">
            <div className="grid h-16 w-16 place-items-center rounded-full bg-[#4F8CFF] text-white shadow-[0_0_40px_rgba(79,140,255,0.4)] transition-transform duration-500 group-hover:scale-110">
              <Play className="h-6 w-6 fill-current" />
            </div>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-6 md:p-7">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-2xl font-semibold leading-snug">
              {project.title}
            </h3>
            <ArrowUpRight className="h-5 w-5 flex-none text-white/70 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
          </div>
          <p className="mt-3 text-sm leading-relaxed text-white/60">{project.description}</p>
          <p className="mt-4 line-clamp-2 text-xs leading-relaxed text-white/40">{project.videoTitle}</p>
          <div className="mt-auto pt-6 text-[10px] uppercase tracking-[0.28em] text-white/45">
            {project.tools}
          </div>
        </div>
      </div>
    </a>
  )
}

export default Work
