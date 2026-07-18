import React from 'react'
import { metrics } from '../utils/data'
import { motion } from 'framer-motion'

export default function Metrics() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      {metrics.map((m, i) => (
        <motion.div key={m.label} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="glass p-6 rounded-xl text-center">
          <AnimatedCounter value={m.value} suffix={m.suffix} />
          <div className="text-sm text-muted mt-2">{m.label}</div>
        </motion.div>
      ))}
    </div>
  )
}

function AnimatedCounter({ value = 0, suffix = '' }) {
  const [num, setNum] = React.useState(0)
  React.useEffect(() => {
    let raf = null
    let start = null
    const duration = 900
    const step = (t) => {
      if (!start) start = t
      const elapsed = t - start
      const progress = Math.min(elapsed / duration, 1)
      setNum(Math.floor(progress * value))
      if (progress < 1) {
        raf = requestAnimationFrame(step)
      } else {
        setNum(value)
      }
    }
    raf = requestAnimationFrame(step)
    return () => raf && cancelAnimationFrame(raf)
  }, [value])

  return <div className="text-3xl md:text-4xl font-extrabold">{num}{suffix}</div>
}
