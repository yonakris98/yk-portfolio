import React from 'react'
import { skills } from '../utils/data'
import { motion } from 'framer-motion'

function Badge({ children }) {
  return <span className="text-xs glass px-3 py-1 rounded-full">{children}</span>
}

export default function Skills() {
  return (
    <>
      <h2 className="text-2xl font-extrabold mb-6">Skills</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {Object.entries(skills).map(([k, list]) => (
          <motion.div key={k} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} className="glass p-5 rounded-xl">
            <div className="font-semibold capitalize">{k}</div>
            <div className="mt-3 flex flex-wrap gap-3">
              {list.map((s) => <Badge key={s}>{s}</Badge>)}
            </div>
          </motion.div>
        ))}
      </div>
    </>
  )
}
