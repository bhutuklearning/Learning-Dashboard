'use client'

import { useRef } from 'react'
import type { ElementType } from 'react'
import { motion, useInView } from 'framer-motion'
import * as Icons from 'lucide-react'
import { BookOpen } from 'lucide-react'
import { Course } from '@/lib/types'

interface CourseCardProps {
  course: Course
  index: number
}

export default function CourseCard({ course, index }: CourseCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true })

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const IconComponent = ((Icons as any)[course.icon_name] as ElementType) ?? BookOpen

  // Define unique subtle gradients for different courses to make the bento layout colorful and premium
  const meshGradients = [
    'radial-gradient(circle at 10% 20%, rgba(99,102,241,0.08) 0%, transparent 60%)', // Indigo
    'radial-gradient(circle at 90% 80%, rgba(139,92,246,0.08) 0%, transparent 60%)', // Violet
    'radial-gradient(circle at 80% 20%, rgba(16,185,129,0.06) 0%, transparent 50%)', // Emerald
    'radial-gradient(circle at 20% 80%, rgba(6,182,212,0.07) 0%, transparent 55%)', // Cyan
  ]
  const backgroundMesh = `${meshGradients[index % meshGradients.length]}, var(--bg-card)`

  return (
    <motion.article
      whileHover="hover"
      initial="rest"
      animate="rest"
      whileTap={{ scale: 0.99 }}
      variants={{
        rest: { scale: 1, y: 0 },
        hover: { scale: 1.02, y: -2 }
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="relative rounded-2xl p-[1px] h-full cursor-pointer overflow-hidden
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

      {/* Main card body with abstract gradient mesh & noise grain */}
      <div 
        className="relative rounded-[15px] p-5 h-full flex flex-col justify-between grain-overlay"
        style={{ background: backgroundMesh }}
      >
        <div className="relative z-10 flex-1">
          <div className="flex items-start justify-between gap-2 mb-4">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center
                bg-[var(--accent-glow)] border border-[var(--border-active)]"
            >
              <IconComponent size={18} className="text-[var(--accent-primary)]" />
            </div>
            <span
              className="text-xs px-2 py-0.5 rounded-full
                bg-[var(--accent-glow)] text-[var(--accent-primary)]
                border border-[var(--border-active)]"
            >
              In Progress
            </span>
          </div>

          <h3 className="text-sm font-semibold text-[var(--text-primary)] line-clamp-2 mb-4">
            {course.title}
          </h3>
        </div>

        <div className="relative z-10 mt-auto">
          <div className="flex items-center justify-between gap-2 mb-2">
            <div ref={ref} className="relative h-1.5 w-full rounded-full bg-[var(--bg-elevated)] overflow-hidden">
              <motion.div
                className="absolute inset-y-0 left-0 w-full rounded-full origin-left"
                style={{
                  background:
                    'linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))',
                }}
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: course.progress / 100 } : { scaleX: 0 }}
                transition={{
                  duration: 1.0,
                  ease: [0.34, 1.56, 0.64, 1],
                  delay: index * 0.1,
                }}
              />
            </div>
            <span className="text-xs text-[var(--text-muted)] shrink-0">{course.progress}%</span>
          </div>
        </div>
      </div>
    </motion.article>
  )
}
