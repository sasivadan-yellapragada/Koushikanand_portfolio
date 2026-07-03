function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/10 px-6 py-8 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm text-white/45 md:flex-row md:items-center md:justify-between">
        <a href="#top" className="inline-flex items-center gap-2 font-display text-white">
          <span className="h-2 w-2 rounded-full bg-[#4F8CFF] shadow-[0_0_12px_#4F8CFF]"></span>
          YK<span className="text-white/40">.studio</span>
        </a>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <a className="transition hover:text-white" href="#work">Work</a>
          <a className="transition hover:text-white" href="#about">About</a>
          <a className="transition hover:text-white" href="#experience">Experience</a>
          <a className="transition hover:text-white" href="#contact">Contact</a>
        </div>
        <p>© {year} Yellapragada Koushikanand. Built for the edit room.</p>
      </div>
    </footer>
  )
}

export default Footer
