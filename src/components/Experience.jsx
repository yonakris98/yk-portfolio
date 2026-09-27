import React from 'react'
import { motion } from 'framer-motion'
import { experience } from '../utils/data'
import Section, { fadeUp } from './Section'

export default function Experience() {
  return (
    <Section
      id="experience"
      index="02"
      eyebrow="Experience"
      title="From building enterprise apps to securing them"
      intro="Four years of hands-on mobile and web engineering for banking, retail, and property clients — now applied to owning enterprise cybersecurity accounts end to end."
    >
      <ol className="relative space-y-6 border-l border-line pl-6 sm:pl-10">
        {experience.map((job, i) => (
          <motion.li key={job.company} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.05 }} className="relative">
            <span
              aria-hidden
              className={`absolute -left-[31px] top-7 h-3 w-3 rounded-full border-2 sm:-left-[47px] ${
                job.current ? 'border-navy-700 bg-navy-700' : 'border-line bg-canvas'
              }`}
            />
            <article className="card p-6 sm:p-8">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-lg font-semibold">{job.role}</h3>
                  <p className="text-sm font-medium text-navy-700">{job.company}</p>
                </div>
                <div className="flex items-center gap-2">
                  {job.current && (
                    <span className="rounded-full bg-navy-50 px-2.5 py-0.5 text-xs font-medium text-navy-700">Current</span>
                  )}
                  <p className="font-mono text-xs text-muted">{job.period}</p>
                </div>
              </div>

              {job.projects && (
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-medium text-muted">Projects</span>
                  {job.projects.map((p) => (
                    <span key={p} className="chip">{p}</span>
                  ))}
                </div>
              )}

              <ul className="mt-5 space-y-2.5 text-sm leading-relaxed">
                {job.highlights.map((h) => (
                  <li key={h} className="flex gap-3">
                    <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-navy-600" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </article>
          </motion.li>
        ))}
      </ol>
    </Section>
  )
}
