import React from 'react'
import { contact } from '../utils/data'
import { motion } from 'framer-motion'

export default function Contact() {
  return (
    <div className="glass p-8 rounded-xl md:flex md:items-center md:justify-between">
      <div>
        <h3 className="text-2xl font-extrabold">Let's Build Secure Cybersecurity Solutions Together</h3>
        <p className="text-muted mt-2">Available for technical account management, solution architecture, cybersecurity pre-sales, and enterprise engagements.</p>

        <div className="mt-4 flex flex-col sm:flex-row gap-3">
          <a href={`mailto:${contact.email}`} className="btn btn-primary">Email — {contact.email}</a>
          <a href={contact.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost">LinkedIn</a>
        </div>
      </div>

      <div className="mt-6 md:mt-0 text-right">
        <div className="text-muted">Phone</div>
        <div className="font-semibold">{contact.phone}</div>
        <a href="/resume.pdf" className="btn btn-ghost mt-4">Download Resume</a>
      </div>
    </div>
  )
}
