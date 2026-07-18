import React from 'react'
import { about } from '../utils/data'
import { motion } from 'framer-motion'

export default function Experience() {
  return (
    <div>
      <h2 className="text-2xl font-extrabold mb-6">Experience</h2>
      <div className="relative">
        <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-white/6" />
        <div className="ml-12 space-y-6">
          {about.timeline.map((t, i) => (
            <motion.div key={t.title} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }} className="flex items-start gap-4">
              <div className="w-3 h-3 rounded-full bg-gradient-to-br from-primary to-secondary mt-2" />
              <div className="glass p-4 rounded-lg w-full">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold">{t.title}</div>
                    <div className="text-sm text-muted">{t.year}</div>
                  </div>
                </div>
                <div className="text-muted mt-2">{t.desc}</div>
                <div className="mt-3 flex gap-2 text-xs text-muted">
                  <span className="glass px-2 py-1 rounded">Responsibilities</span>
                  <span className="glass px-2 py-1 rounded">Client Engagement</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
