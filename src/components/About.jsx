import React from 'react'
import { about } from '../utils/data'
import { motion } from 'framer-motion'

export default function About() {
  return (
    <div className="grid md:grid-cols-3 gap-6 items-start">
      <motion.div initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} className="glass p-6 rounded-xl md:col-span-1">
        <h3 className="text-xl font-semibold">About</h3>
        <p className="text-muted mt-3">{about.summary}</p>
      </motion.div>

      <div className="md:col-span-2">
        <div className="space-y-4">
          {about.timeline.map((t, i) => (
            <motion.div key={t.title} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }} className="glass p-4 rounded-lg flex items-center gap-4">
              <div className="w-24 shrink-0 text-sm text-muted">{t.year}</div>
              <div className="min-w-0 flex-1">
                <div className="font-semibold">{t.title}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
