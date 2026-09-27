import React from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, Linkedin, Download, ArrowUpRight } from 'lucide-react'
import { contact } from '../utils/data'
import { fadeUp } from './Section'

const channels = [
  { icon: Mail, label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
  { icon: Phone, label: 'Phone', value: contact.phone, href: contact.phoneHref },
  { icon: Linkedin, label: 'LinkedIn', value: contact.linkedinLabel, href: contact.linkedin, external: true }
]

export default function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="container-page">
        <motion.div {...fadeUp} className="overflow-hidden rounded-2xl bg-navy-900 p-8 text-white sm:p-12">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-navy-100/70">
                <span className="text-navy-100/40">06</span> / Contact
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Let's talk about your security roadmap.</h2>
              <p className="mt-4 max-w-md leading-relaxed text-navy-100/80">
                Open to conversations on technical account management, cybersecurity pre-sales, and solution architecture roles
                and engagements.
              </p>
              <a
                href={contact.resume}
                download
                className="btn mt-8 bg-white text-navy-900 hover:bg-navy-50"
              >
                <Download size={15} /> Download full CV (PDF)
              </a>
            </div>

            <ul className="divide-y divide-white/10 overflow-hidden rounded-xl border border-white/10">
              {channels.map(({ icon: Icon, label, value, href, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                    className="group flex items-center gap-4 p-5 transition-colors hover:bg-white/5"
                  >
                    <Icon size={18} strokeWidth={1.75} className="shrink-0 text-navy-100/70" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs text-navy-100/60">{label}</span>
                      <span className="block truncate text-sm font-medium text-white">{value}</span>
                    </span>
                    <ArrowUpRight size={16} className="shrink-0 text-navy-100/40 transition-colors group-hover:text-white" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
