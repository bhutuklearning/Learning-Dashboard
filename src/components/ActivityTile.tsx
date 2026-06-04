'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const ACTIVITY_DATA = Array.from({ length: 84 }, (_, i) => {
  const seed = (i * 9301 + 49297) % 233280
  const val = seed / 233280
  if (val > 0.8) return 3
  if (val > 0.6) return 2
  if (val > 0.35) return 1
  return 0
})

const cellColors: Record<number, string> = {
  0: 'bg-[var(--bg-elevated)]',
  1: 'bg-indigo-900/60',
  2: 'bg-indigo-600/70',
  3: 'bg-indigo-400',
}

export default function ActivityTile() {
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
      className="relative rounded-2xl p-[1px] overflow-hidden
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
        className="relative rounded-[15px] p-6 grain-overlay"
        style={{
          background:
            'radial-gradient(ellipse at 50% 80%, rgba(99,102,241,0.05) 0%, transparent 65%), var(--bg-card)',
        }}
      >
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-[var(--text-primary)]">Activity</h2>
            <span className="text-xs text-[var(--text-muted)]">84 contributions this year</span>
          </div>

          <div className="grid gap-1" style={{ gridTemplateColumns: 'repeat(12, 1fr)' }}>
            {Array.from({ length: 12 }, (_, week) => (
              <div key={week} className="flex flex-col gap-1">
                {Array.from({ length: 7 }, (_, day) => {
                  const idx = week * 7 + day
                  const level = ACTIVITY_DATA[idx] ?? 0
                  return (
                    <motion.div
                      key={day}
                      className={cn('w-2.5 h-2.5 rounded-sm', cellColors[level])}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{
                        delay: week * 0.03 + day * 0.005,
                        type: 'spring',
                        stiffness: 400,
                        damping: 25,
                      }}
                    />
                  )
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  )
}
