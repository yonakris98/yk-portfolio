import React from 'react'
import { caseStudies } from '../utils/data'
import { motion } from 'framer-motion'

export default function CaseStudies() {
  return (
    <>
      <h2 className="text-2xl font-extrabold mb-6">Case Studies</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {caseStudies.map((c, i) => (
          <motion.div key={c.title} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className="glass p-5 rounded-xl">
            <div className="font-semibold">{c.title}</div>
            <div className="text-sm text-muted mt-3"><strong>Problem:</strong> {c.problem}</div>
            <div className="text-sm text-muted mt-2"><strong>Solution:</strong> {c.solution}</div>
            <div className="text-sm mt-3"><strong>Outcome:</strong> <span className="font-semibold">{c.outcome}</span></div>
          </motion.div>
        ))}
      </div>
    </>
  )
}
