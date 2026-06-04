'use client'

import { motion } from 'framer-motion'
import { Flame } from 'lucide-react'
import { Student } from '@/lib/types'
import { cn } from '@/lib/utils'

interface HeroTileProps {
  student: Student
}

const dotVariants = {
  hidden: { opacity: 0, scale: 0 },
  show: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: i * 0.06, type: 'spring' as const, stiffness: 400, damping: 20 },
  }),
}

export default function HeroTile({ student }: HeroTileProps) {
  const streakDots = Array.from(
    { length: 7 },
    (_, i) => i < student.streak % 7 || student.streak >= 7
  )

  return (
    <motion.div
      whileHover="hover"
      initial="rest"
      animate="rest"
      variants={{
        rest: { scale: 1 },
        hover: { scale: 1.01 }
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="relative rounded-2xl p-[1px] min-h-44 h-full overflow-hidden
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
        className="relative rounded-[15px] p-6 h-full grain-overlay flex flex-col justify-center"
        style={{
          background:
            'radial-gradient(ellipse at 20% 50%, rgba(99,102,241,0.08) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(139,92,246,0.06) 0%, transparent 50%), var(--bg-card)',
        }}
      >
        <div className="relative z-10 flex flex-col justify-center h-full">
          <p className="text-xs uppercase tracking-widest text-[var(--text-muted)]">
            Learning Dashboard
          </p>
          <h1 className="mt-2 text-2xl lg:text-3xl font-bold text-[var(--text-primary)]">
            Welcome back, {student.name}
          </h1>
          <p className="mt-1 text-[var(--text-secondary)]">Ready to continue your journey?</p>

          <div className="flex items-center gap-2 mt-4">
            <Flame size={14} className="text-orange-400" />
            <span className="text-xs text-[var(--text-muted)]">{student.streak} day streak</span>
            <div className="flex gap-1.5 ml-2">
              {streakDots.map((active, i) => (
                <motion.div
                  key={i}
                  custom={i}
                  variants={dotVariants}
                  initial="hidden"
                  animate="show"
                  className={cn(
                    'w-2.5 h-2.5 rounded-full',
                    active
                      ? 'bg-orange-400 shadow-[0_0_6px_rgba(251,146,60,0.6)]'
                      : 'bg-[var(--bg-elevated)]'
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
