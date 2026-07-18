import React from 'react'
import { solutions } from '../utils/data'
import { motion } from 'framer-motion'
import { Shield } from 'lucide-react'

export default function Solutions() {
  return (
    <>
      <h2 className="text-2xl font-extrabold mb-6">Enterprise Solutions</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {solutions.map((s, i) => (
          <motion.div key={s.id} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className="glass p-5 rounded-xl hover:translate-y-[-6px] transform transition">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-md bg-gradient-to-br from-primary to-secondary">
                <Shield color="white" size={18} />
              </div>
              <div>
                <div className="font-semibold">{s.title}</div>
                <div className="text-muted text-sm">{s.desc}</div>
              </div>
            </div>

            <ul className="mt-4 text-sm space-y-2 text-muted">
              {s.capabilities.map((c) => (
                <li key={c} className="flex items-center gap-2">
                  <span className="inline-block w-1 h-1 rounded-full bg-accent" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </>
  )
}
