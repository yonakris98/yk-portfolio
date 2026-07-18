import React, { useState, useEffect } from 'react'
import { Link as ScrollLink } from 'react-scroll'
import { Menu, X } from 'lucide-react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = ['home','about','experience','solutions','case-studies','skills','certifications','contact']

  return (
    <header className={`fixed w-full z-40 transition-all ${scrolled ? 'backdrop-blur-md bg-[rgba(2,6,23,0.36)] border-b border-white/3' : 'bg-transparent'}`}>
      <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div aria-hidden className="text-xl font-extrabold bg-clip-text text-transparent" style={{background: 'linear-gradient(90deg,#3B82F6,#38BDF8)'}}>YK</div>
          <span className="text-sm text-muted">Technical Account Manager</span>
        </div>

        <div className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <ScrollLink
              key={l}
              to={l}
              smooth
              offset={-80}
              duration={500}
              className="text-sm text-muted hover:text-text cursor-pointer capitalize"
              role="link"
              tabIndex={0}
            >
              {l.replace('-', ' ')}
            </ScrollLink>
          ))}
          <a href="/resume.pdf" className="btn btn-primary ml-4" target="_blank" rel="noreferrer">Resume</a>
        </div>

        <div className="md:hidden">
          <button aria-label="toggle menu" onClick={() => setOpen(!open)} className="p-2 rounded-md glass">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden container mx-auto px-6 pb-6">
          <div className="glass p-4 rounded-lg flex flex-col gap-3">
            {links.map((l) => (
              <ScrollLink key={l} to={l} smooth offset={-80} duration={500} onClick={() => setOpen(false)} className="text-sm text-muted hover:text-text cursor-pointer capitalize">
                {l.replace('-', ' ')}
              </ScrollLink>
            ))}
            <a href="/resume.pdf" className="btn btn-primary mt-2">Resume</a>
          </div>
        </div>
      )}
    </header>
  )
}
