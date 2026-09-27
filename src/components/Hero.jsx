import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Download, Linkedin, MapPin } from 'lucide-react'
import { profile, metrics, contact } from '../utils/data'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(#E4E6EA 1px, transparent 1px), linear-gradient(90deg, #E4E6EA 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse 70% 60% at 70% 20%, black, transparent)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 70% 20%, black, transparent)'
        }}
      />

      <div className="container-page">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-3xl">
          <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>{profile.role}</span>
            <span aria-hidden className="hidden text-line sm:inline">|</span>
            <span>{profile.focus}</span>
          </p>

          <h1 className="mt-5 text-4xl font-semibold leading-[1.1] sm:text-6xl">{profile.name}</h1>

          <p className="mt-6 text-xl leading-snug text-ink sm:text-2xl">{profile.headline}</p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed">
            6+ years across enterprise cybersecurity and software engineering — leading pre-sales, solution architecture, and
            Proof of Concept delivery for banking, financial services, and government customers.
          </p>

          <p className="mt-5 flex items-center gap-1.5 text-sm text-muted">
            <MapPin size={15} /> {profile.location}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="btn-primary">
              Get in touch <ArrowRight size={15} />
            </a>
            <a href={contact.resume} className="btn-secondary" download>
              <Download size={15} /> Download CV
            </a>
            <a href={contact.linkedin} target="_blank" rel="noreferrer" className="btn-secondary">
              <Linkedin size={15} /> LinkedIn
            </a>
          </div>
        </motion.div>

        <motion.dl
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-16 grid grid-cols-2 overflow-hidden rounded-xl border border-line bg-line gap-px lg:grid-cols-4"
        >
          {metrics.map((m) => (
            <div key={m.label} className="bg-surface p-5 sm:p-6">
              <dt className="sr-only">{m.label}</dt>
              <dd className="text-3xl font-semibold tracking-tight text-navy-700 sm:text-4xl">{m.value}</dd>
              <dd className="mt-1.5 text-sm leading-snug text-muted">{m.label}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  )
}
