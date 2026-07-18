import React from 'react'
import { motion } from 'framer-motion'
import { Activity, ShieldCheck } from 'lucide-react'

export default function FloatingDashboard() {
  return (
    <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="glass rounded-2xl p-6 w-full">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-primary to-secondary p-2 rounded-md shadow-soft-glow">
              <ShieldCheck color="white" size={16} />
            </div>
            <div>
              <div className="text-xs text-muted">Active POCs</div>
              <div className="text-lg font-semibold">12</div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="p-3 rounded-lg glass">
              <div className="text-xs text-muted">Uptime</div>
              <div className="font-semibold mt-1">99.98%</div>
            </div>
            <div className="p-3 rounded-lg glass">
              <div className="text-xs text-muted">Alerts</div>
              <div className="font-semibold mt-1 text-accent">4</div>
            </div>
          </div>
        </div>

        <div className="w-28">
          <div className="bg-gradient-to-br from-[#0ea5e9]/10 to-[#3b82f6]/6 h-16 rounded-lg flex items-center justify-center">
            <Activity color="#60A5FA" />
          </div>
        </div>
      </div>

      <div className="mt-4">
        <div className="h-2 rounded-full bg-[rgba(255,255,255,0.04)] overflow-hidden">
          <div className="h-full bg-gradient-to-r from-primary to-secondary" style={{ width: '68%' }} />
        </div>
      </div>
    </motion.div>
  )
}
