import React from 'react'
import { motion } from 'framer-motion'
import { profile, expertise } from '../utils/data'
import Section, { fadeUp } from './Section'

export default function About() {
  return (
    <Section id="about" index="01" eyebrow="About" title="Technical credibility, customer-first delivery" alt>
      <div className="grid gap-12 lg:grid-cols-5">
        <motion.div {...fadeUp} className="space-y-5 text-base leading-relaxed lg:col-span-3">
          <p>{profile.summary}</p>
          <p>{profile.summaryDetail}</p>
          <div className="pt-2">
            <p className="text-sm font-medium text-ink">Industries served</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {profile.sectors.map((s) => (
                <span key={s} className="chip">{s}</span>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="space-y-6 lg:col-span-2">
          {expertise.map((group, i) => (
            <motion.div key={group.title} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.08 }} className="card bg-canvas p-6">
              <h3 className="text-base font-semibold">{group.title}</h3>
              <ul className="mt-4 space-y-2 text-sm">
                {group.items.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-navy-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  )
}
