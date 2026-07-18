import React, { useRef, useState } from 'react'
import { hero } from '../utils/data'
import FloatingDashboard from './FloatingDashboard'
import { motion } from 'framer-motion'

export default function Hero() {
  const ref = useRef()
  const [pos, setPos] = useState({ x: 0, y: 0 })

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect()
    const x = (e.clientX - rect.left - rect.width / 2) / 30
    const y = (e.clientY - rect.top - rect.height / 2) / 30
    setPos({ x, y })
  }

  return (
    <section id="home" className="min-h-screen flex items-center container mx-auto px-6">
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-4xl md:text-5xl font-extrabold leading-tight max-w-2xl">
            {hero.headline}
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }} className="text-muted mt-6 max-w-xl">
            {hero.sub}
          </motion.p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.22 }} className="mt-8 flex gap-4">
            <a href="/resume.pdf" className="btn btn-primary" aria-label="Download resume">Download Resume</a>
            <a href="#contact" className="btn btn-ghost" aria-label="Contact me">Contact Me</a>
          </motion.div>

          <div className="mt-8 grid grid-cols-2 gap-4">
            <div className="glass p-4 rounded-xl">
              <div className="text-sm text-muted">Primary focus</div>
              <div className="font-semibold mt-2">Enterprise Cybersecurity Strategy</div>
            </div>
            <div className="glass p-4 rounded-xl">
              <div className="text-sm text-muted">Specialties</div>
              <div className="font-semibold mt-2">Mobile Security • Endpoint • Architecture</div>
            </div>
          </div>
        </div>

        <div ref={ref} onMouseMove={handleMove} className="relative flex justify-center">
          <motion.div animate={{ x: pos.x, y: pos.y }} transition={{ type: 'spring', stiffness: 50 }} className="w-full max-w-[520px]">
            <FloatingDashboard />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
