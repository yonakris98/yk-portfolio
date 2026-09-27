import React, { useState, useEffect } from 'react'
import { Menu, X, Download } from 'lucide-react'
import { contact } from '../utils/data'

const links = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'solutions', label: 'Solutions' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' }
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    links.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors ${
        scrolled || open ? 'border-b border-line bg-canvas/90 backdrop-blur' : 'bg-transparent'
      }`}
    >
      <nav className="container-page flex h-16 items-center justify-between">
        <a href="#top" className="flex items-center gap-3" aria-label="Yonatan Kristanto — back to top">
          <span className="grid h-8 w-8 place-items-center rounded-md bg-navy-700 text-xs font-bold tracking-wide text-white">YK</span>
          <span className="hidden text-sm font-semibold text-ink sm:inline">Yonatan Kristanto</span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={`text-sm transition-colors hover:text-ink ${active === l.id ? 'font-medium text-ink' : 'text-muted'}`}
            >
              {l.label}
            </a>
          ))}
          <a href={contact.resume} className="btn-primary" download>
            <Download size={15} /> Download CV
          </a>
        </div>

        <button
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="rounded-md border border-line bg-surface p-2 text-ink lg:hidden"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {open && (
        <div className="container-page pb-5 lg:hidden">
          <div className="flex flex-col gap-1 border-t border-line pt-3">
            {links.map((l) => (
              <a key={l.id} href={`#${l.id}`} onClick={() => setOpen(false)} className="rounded-md px-2 py-2 text-sm text-body hover:bg-surface">
                {l.label}
              </a>
            ))}
            <a href={contact.resume} className="btn-primary mt-2" download>
              <Download size={15} /> Download CV
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
