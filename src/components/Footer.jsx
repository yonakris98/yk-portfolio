import React from 'react'
import { profile } from '../utils/data'

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-col gap-2 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p>
          {profile.role} · {profile.location}
        </p>
      </div>
    </footer>
  )
}
