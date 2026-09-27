import React from 'react'
import { motion } from 'framer-motion'

export const fadeUp = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.5, ease: 'easeOut' }
}

export default function Section({ id, index, eyebrow, title, intro, alt = false, children }) {
  return (
    <section id={id} className={`py-20 sm:py-28 ${alt ? 'border-y border-line bg-surface' : ''}`}>
      <div className="container-page">
        <motion.header {...fadeUp} className="mb-12 max-w-2xl">
          <p className="eyebrow">
            <span className="text-muted">{index}</span> / {eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">{title}</h2>
          {intro && <p className="mt-4 text-base leading-relaxed">{intro}</p>}
        </motion.header>
        {children}
      </div>
    </section>
  )
}
