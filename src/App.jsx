import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Work from './components/Work'
import Reel from './components/Reel'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Recognition from './components/Recognition'
import EducationLanguages from './components/EducationLanguages'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CursorGlow from './components/CursorGlow'
import { useEffect } from 'react'

function App() {
  useEffect(() => {
    if (!window.location.hash) return

    const id = window.location.hash.slice(1)
    const timeout = window.setTimeout(() => {
      const target = document.getElementById(id)
      if (target) {
        const previousBehavior = document.documentElement.style.scrollBehavior
        document.documentElement.style.scrollBehavior = 'auto'
        window.scrollTo(0, target.offsetTop)
        document.documentElement.style.scrollBehavior = previousBehavior
      }
    }, 100)

    return () => window.clearTimeout(timeout)
  }, [])

  return (
    <main className="relative min-h-screen bg-[#0A0A0A] text-white overflow-x-hidden">
      <CursorGlow />
      <Header />
      <Hero />
      <About />
      <Work />
      <Reel />
      <Experience />
      <Skills />
      <Recognition />
      <EducationLanguages />
      <Contact />
      <Footer />
    </main>
  )
}

export default App
