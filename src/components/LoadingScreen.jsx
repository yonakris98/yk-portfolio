import React from 'react'
import { motion } from 'framer-motion'

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-b from-background/90 to-background/80">
      <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1.6 }} className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
        <div className="w-8 h-8 rounded-full bg-[rgba(255,255,255,0.06)]" />
      </motion.div>
    </div>
  )
}
