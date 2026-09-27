import React from 'react'
import { motion } from 'framer-motion'
import { Smartphone, MonitorCheck, Bug, Network, FileLock2, SearchCheck } from 'lucide-react'
import { solutions, engagements } from '../utils/data'
import Section, { fadeUp } from './Section'

const icons = {
  appsuit: Smartphone,
  epp: MonitorCheck,
  mds: Bug,
  trusguard: Network,
  dlp: FileLock2,
  assessment: SearchCheck
}

export default function Solutions() {
  return (
    <Section
      id="solutions"
      index="03"
      eyebrow="Solutions"
      title="Enterprise security portfolio"
      intro="Solutions I scope, demonstrate, deploy, and support for enterprise customers — spanning mobile, endpoint, network, and data security."
      alt
    >
      <div className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {solutions.map((s, i) => {
          const Icon = icons[s.id]
          return (
            <motion.div key={s.id} {...fadeUp} transition={{ ...fadeUp.transition, delay: (i % 3) * 0.06 }} className="bg-surface p-6">
              <div className="flex items-center justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-navy-50 text-navy-700">
                  <Icon size={19} strokeWidth={1.75} />
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted">{s.vendor}</span>
              </div>
              <h3 className="mt-5 text-base font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          )
        })}
      </div>

      <h3 className="mt-20 text-xl font-semibold">How I engage</h3>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {engagements.map((e, i) => (
          <motion.article key={e.title} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.06 }} className="card flex flex-col bg-canvas p-6">
            <p className="font-mono text-xs text-navy-600">0{i + 1}</p>
            <h4 className="mt-2 text-base font-semibold">{e.title}</h4>
            <dl className="mt-4 flex-1 space-y-3 text-sm leading-relaxed">
              <div>
                <dt className="font-medium text-ink">Context</dt>
                <dd>{e.context}</dd>
              </div>
              <div>
                <dt className="font-medium text-ink">Approach</dt>
                <dd>{e.approach}</dd>
              </div>
            </dl>
            <p className="mt-5 border-t border-line pt-4 text-sm font-medium text-navy-700">{e.result}</p>
          </motion.article>
        ))}
      </div>
    </Section>
  )
}
