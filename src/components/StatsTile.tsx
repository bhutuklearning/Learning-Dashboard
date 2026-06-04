'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { BookOpen, CheckCircle2, Flame } from 'lucide-react'

interface StatsTileProps {
  streak: number
}

interface StatConfig {
  label: string
  target: number
  icon: typeof Flame
}

function AnimatedStat({
  label,
  target,
  icon: Icon,
}: {
  label: string
  target: number
  icon: typeof Flame
}) {
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    if (target === 0) return

    let start = 0
    const step = Math.max(1, Math.ceil(target / 20))
    const intervalMs = 1200 / target
    const timer = setInterval(() => {
      start = Math.min(start + step, target)
      setDisplayValue(start)
      if (start >= target) clearInterval(timer)
    }, intervalMs)
    return () => clearInterval(timer)
  }, [target])

  return (
    <div className="flex flex-col gap-1 flex-1">
      <Icon size={16} className="text-[var(--accent-primary)] mb-1" />
      <span className="text-2xl font-bold text-[var(--text-primary)]">{displayValue}</span>
      <span className="text-xs text-[var(--text-muted)]">{label}</span>
    </div>
  )
}

export default function StatsTile({ streak }: StatsTileProps) {
  const stats: StatConfig[] = [
    { label: 'Current Streak', target: streak, icon: Flame },
    { label: 'Courses Active', target: 4, icon: BookOpen },
    { label: 'Completed', target: 12, icon: CheckCircle2 },
  ]

  return (
    <motion.section
      whileHover="hover"
      initial="rest"
      animate="rest"
      variants={{
        rest: { scale: 1 },
        hover: { scale: 1.01 }
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="relative rounded-2xl p-[1px] h-full min-h-44 overflow-hidden
        transition-shadow duration-300 hover:shadow-[var(--shadow-glow)]"
      style={{ boxShadow: 'var(--shadow-card)' }}
    >
      {/* Animated glowing border background */}
      <motion.div
        className="absolute inset-0 -z-10"
        style={{
          background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
        }}
        variants={{
          rest: { opacity: 0 },
          hover: { opacity: 1 }
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      />

      {/* Default border background */}
      <div className="absolute inset-0 -z-20 bg-[var(--border-subtle)]" />

      {/* Main card body with mesh and noise grain */}
      <div 
        className="relative rounded-[15px] p-6 h-full flex flex-col justify-center grain-overlay"
        style={{
          background:
            'radial-gradient(ellipse at 80% 50%, rgba(139,92,246,0.06) 0%, transparent 60%), var(--bg-card)',
        }}
      >
        <div className="relative z-10 flex items-stretch divide-x divide-[var(--border-subtle)]">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={index > 0 ? 'pl-4 flex-1' : 'pr-4 flex-1'}
            >
              <AnimatedStat label={stat.label} target={stat.target} icon={stat.icon} />
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
