import React, { useEffect, useState } from 'react'

export default function ScrollProgress() {
  const [pct, setPct] = useState(0)
  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight
      const scrolled = window.scrollY
      const p = Math.min(100, (scrolled / total) * 100)
      setPct(p)
    }
    window.addEventListener('scroll', onScroll)
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <div className="fixed top-0 left-0 right-0 h-1 z-50">
      <div style={{ width: `${pct}%` }} className="h-full bg-gradient-to-r from-primary to-secondary shadow-soft-glow" />
    </div>
  )
}
