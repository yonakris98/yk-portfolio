import React from 'react'
import { motion } from 'framer-motion'
import { skills } from '../utils/data'
import Section, { fadeUp } from './Section'

export default function Skills() {
  return (
    <Section id="skills" index="04" eyebrow="Skills" title="Technical toolkit">
      <div className="card divide-y divide-line">
        {skills.map((group) => (
          <motion.div key={group.title} {...fadeUp} className="grid gap-3 p-6 sm:grid-cols-4 sm:gap-6">
            <h3 className="text-sm font-semibold">{group.title}</h3>
            <div className="flex flex-wrap gap-2 sm:col-span-3">
              {group.items.map((s) => (
                <span key={s} className="chip">{s}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
