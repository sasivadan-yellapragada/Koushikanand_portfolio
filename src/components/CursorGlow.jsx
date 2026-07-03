import { useEffect, useState } from 'react'

function CursorGlow() {
  const [pos, setPos] = useState({ x: -200, y: -200 })

  useEffect(() => {
    const handleMouse = (e) => {
      setPos({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouse)
    return () => window.removeEventListener('mousemove', handleMouse)
  }, [])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[1] hidden md:block"
      style={{ transform: `translateX(${pos.x - 250}px) translateY(${pos.y - 250}px)` }}
    >
      <div className="-translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,_rgba(79,140,255,0.14),_transparent_60%)] blur-2xl"></div>
    </div>
  )
}

export default CursorGlow
