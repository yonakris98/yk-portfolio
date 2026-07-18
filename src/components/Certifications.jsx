import React from 'react'
import { certifications } from '../utils/data'
import { motion } from 'framer-motion'

export default function Certifications() {
  return (
    <>
      <h2 className="text-2xl font-extrabold mb-6">Certifications</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {certifications.map((c, i) => (
          <motion.div key={c.title} initial={{ opacity: 0, y: 6 }} whileInView={{ opacity: 1, y: 0 }} className="glass p-5 rounded-xl text-center">
            <div className="text-muted text-xs">Certificate</div>
            <div className="font-semibold mt-2">{c.title}</div>
          </motion.div>
        ))}
      </div>
    </>
  )
}
