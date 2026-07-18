import React from 'react'

export default function AnimatedBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      <div className="absolute -left-56 -top-40 w-[800px] h-[800px] rounded-full bg-gradient-to-br from-[#05203A]/20 to-[#0B1220]/10 blur-3xl animate-animate-float mix-blend-screen" />
      <div className="absolute right-[-200px] bottom-[-120px] w-[700px] h-[700px] rounded-full bg-gradient-to-tr from-[#1E3A8A]/16 to-[#0EA5E9]/10 blur-3xl animate-animate-float mix-blend-screen" />
      <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id="aurora" x1="0" x2="1">
            <stop offset="0" stopColor="#05203A" stopOpacity="0.12"/>
            <stop offset="1" stopColor="#0EA5E9" stopOpacity="0.06"/>
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#aurora)" />
      </svg>
    </div>
  )
}
