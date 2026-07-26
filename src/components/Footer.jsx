import React from 'react'

export default function Footer() {
  return (
    <footer className="container mx-auto px-6 py-8 text-muted">
      <div className="flex flex-col md:flex-row md:justify-between items-center gap-4">
        <div>© {new Date().getFullYear()} Yonatan Kristanto — Technical Account Manager</div>
        <div className="text-sm">Built with care • Accessibility & Performance focused</div>
      </div>
    </footer>
  )
}
