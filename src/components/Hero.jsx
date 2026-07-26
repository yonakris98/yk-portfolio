import React from 'react'
import { hero } from '../utils/data'
import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center container mx-auto px-6">
      <div className="w-full max-w-3xl">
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
              <div className="font-semibold mt-2">Enterprise Cybersecurity Consulting</div>
            </div>
            <div className="glass p-4 rounded-xl">
              <div className="text-sm text-muted">Specialties</div>
              <div className="font-semibold mt-2">Mobile Security • EPP/EDR/XDR • Architecture</div>
            </div>
          </div>
      </div>
    </section>
  )
}
