import React from 'react'
import { motion } from 'framer-motion'
import { BadgeCheck, GraduationCap, Languages } from 'lucide-react'
import { certifications, education, languages } from '../utils/data'
import Section, { fadeUp } from './Section'

export default function Certifications() {
  return (
    <Section id="certifications" index="05" eyebrow="Credentials" title="Certifications & education" alt>
      <div className="grid gap-4 md:grid-cols-2">
        {certifications.map((c, i) => (
          <motion.article key={c.title} {...fadeUp} transition={{ ...fadeUp.transition, delay: (i % 2) * 0.06 }} className="card flex gap-4 bg-canvas p-5">
            <BadgeCheck size={20} strokeWidth={1.75} className="mt-0.5 shrink-0 text-navy-700" />
            <div className="min-w-0">
              <h3 className="text-sm font-semibold leading-snug">{c.title}</h3>
              <p className="mt-1 text-sm text-muted">
                {c.issuer} · {c.period}
              </p>
              {c.credentialId && (
                <p className="mt-2 break-all font-mono text-[11px] text-muted">ID {c.credentialId}</p>
              )}
            </div>
          </motion.article>
        ))}
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        <motion.div {...fadeUp} className="card flex gap-4 bg-canvas p-5">
          <GraduationCap size={20} strokeWidth={1.75} className="mt-0.5 shrink-0 text-navy-700" />
          <div>
            <h3 className="text-sm font-semibold">{education.institution}</h3>
            <p className="mt-1 text-sm text-muted">
              {education.degree} · {education.period}
            </p>
          </div>
        </motion.div>
        <motion.div {...fadeUp} className="card flex gap-4 bg-canvas p-5">
          <Languages size={20} strokeWidth={1.75} className="mt-0.5 shrink-0 text-navy-700" />
          <ul className="space-y-1">
            {languages.map((l) => (
              <li key={l.language} className="text-sm">
                <span className="font-semibold text-ink">{l.language}</span> <span className="text-muted">— {l.proficiency}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </Section>
  )
}
