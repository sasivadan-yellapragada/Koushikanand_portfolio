import { ArrowUpRight, Mail, MessageCircle, Send, Phone } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const contactLinks = [
  {
    label: 'Email',
    value: 'Koushikanand.works@gmail.com',
    href: 'mailto:Koushikanand.works@gmail.com',
    icon: Mail,
  },
  {
    label: 'Phone',
    value: '+91 7396648269',
    href: 'tel:+917396648269',
    icon: Phone,
  },
  {
    label: 'Brief',
    value: 'Share footage, deadline, and platform',
    href: 'mailto:Koushikanand.works@gmail.com?subject=Video%20editing%20brief%20for%20Koushik',
    icon: MessageCircle,
  },
]

function Contact() {
  const [ref, isVisible] = useScrollAnimation()

  return (
    <section id="contact" className="relative mx-auto max-w-7xl px-6 py-32 md:px-10 md:py-40">
      <SectionHeading
        badge="Contact"
        words={['Have', 'footage?', 'Let’s', 'shape', 'the', 'story.']}
        description="Send the brief, deadline, platform, and rough footage details. Koushik can help with edits, motion graphics, reels, trailers, podcasts, and campaign videos."
      />

      <div
        ref={ref}
        className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]"
        style={{
          opacity: isVisible ? 1 : 0,
          filter: isVisible ? 'blur(0px)' : 'blur(8px)',
          transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
          transition: 'opacity 700ms ease, filter 700ms ease, transform 700ms ease',
        }}
      >
        <div className="glass-strong rounded-3xl p-8 md:p-10">
          <div className="mb-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#4F8CFF] text-white shadow-[0_0_40px_rgba(79,140,255,0.35)]">
            <Send className="h-7 w-7" />
          </div>
          <h3 className="font-display text-3xl md:text-5xl font-semibold leading-tight text-gradient">
            Available for freelance editing, brand content, and studio collaborations.
          </h3>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="mailto:?subject=Project%20inquiry%20for%20Koushik"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-medium text-black transition hover:bg-white/90"
            >
              Book a Project <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#work"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm font-medium text-white backdrop-blur-xl transition hover:bg-white/5"
            >
              View Work
            </a>
          </div>
        </div>

        <div className="grid gap-4">
          {contactLinks.map((link) => {
            const Icon = link.icon

            return (
              <a
                key={link.label}
                href={link.href}
                className="group glass rounded-3xl p-8 transition duration-500 hover:-translate-y-1 hover:border-[#4F8CFF]/35"
              >
                <div className="flex items-start justify-between gap-5">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl glass-strong text-[#4F8CFF]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-white/45 transition duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white" />
                </div>
                <div className="mt-8 text-[10px] uppercase tracking-[0.3em] text-white/40">{link.label}</div>
                <div className="mt-2 text-xl font-semibold text-white">{link.value}</div>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Contact
