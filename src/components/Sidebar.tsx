'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  BookOpen,
  CalendarDays,
  ChevronLeft,
  GraduationCap,
  House,
  Settings,
  TrendingUp,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { id: 'home', label: 'Home', icon: House },
  { id: 'courses', label: 'Courses', icon: BookOpen },
  { id: 'progress', label: 'Progress', icon: TrendingUp },
  { id: 'calendar', label: 'Calendar', icon: CalendarDays },
  { id: 'settings', label: 'Settings', icon: Settings },
]

interface SidebarProps {
  activeItem: string
  setActiveItem: (item: string) => void
}

export default function Sidebar({ activeItem, setActiveItem }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false)

  useEffect(() => {
    const lgQuery = window.matchMedia('(min-width: 1024px)')
    const syncCollapsed = () => setIsCollapsed(!lgQuery.matches)
    syncCollapsed()
    lgQuery.addEventListener('change', syncCollapsed)
    return () => lgQuery.removeEventListener('change', syncCollapsed)
  }, [])

  return (
    <>
      <motion.nav
        animate={{ width: isCollapsed ? 64 : 240 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="relative hidden md:flex flex-col h-full overflow-hidden
          bg-[var(--bg-surface)] border-r border-[var(--border-subtle)] shrink-0"
        aria-label="Main navigation"
      >
        <div className="flex items-center gap-3 px-4 py-5 min-h-[72px]">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0
              bg-[var(--accent-glow)] border border-[var(--border-active)]"
          >
            <GraduationCap size={18} className="text-[var(--accent-primary)]" />
          </div>
          <AnimatePresence mode="wait">
            {!isCollapsed && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-sm font-semibold text-[var(--text-primary)] whitespace-nowrap"
              >
                Learn
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <ul className="flex-1 px-2 space-y-1">
          {navItems.map((item) => (
            <li key={item.id}>
              <motion.button
                type="button"
                onClick={() => setActiveItem(item.id)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className={cn(
                  'relative w-full flex items-center gap-3 px-3 py-2.5 rounded-lg',
                  'text-[var(--text-secondary)]',
                  activeItem === item.id && 'text-[var(--text-primary)]'
                )}
                aria-current={activeItem === item.id ? 'page' : undefined}
              >
                  {activeItem === item.id && (
                    <motion.div
                      layoutId="sidebar-active-bg"
                      className="absolute inset-0 rounded-lg bg-[var(--accent-glow)]
                        border border-[var(--border-active)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                <item.icon size={18} className="relative z-10 shrink-0" />
                {!isCollapsed && (
                  <span className="relative z-10 text-sm font-medium">{item.label}</span>
                )}
              </motion.button>
            </li>
          ))}
        </ul>

        <div className="p-2 border-t border-[var(--border-subtle)]">
          <motion.button
            type="button"
            onClick={() => setIsCollapsed(!isCollapsed)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="w-full flex items-center justify-center py-2.5 rounded-lg
              text-[var(--text-muted)] hover:text-[var(--text-secondary)]"
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            <motion.div
              animate={{ rotate: isCollapsed ? 180 : 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            >
              <ChevronLeft size={16} />
            </motion.div>
          </motion.button>
        </div>
      </motion.nav>

      <nav
        className="fixed bottom-0 left-0 right-0 z-50 flex md:hidden
          bg-[var(--bg-surface)] border-t border-[var(--border-subtle)] px-2 py-2"
        aria-label="Mobile navigation"
      >
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveItem(item.id)}
            className="flex-1 flex flex-col items-center gap-1 py-2 relative"
            aria-current={activeItem === item.id ? 'page' : undefined}
          >
              {activeItem === item.id && (
                <motion.div
                  layoutId="bottom-nav-active"
                  className="absolute inset-0 rounded-xl bg-[var(--accent-glow)]"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
            <item.icon
              size={20}
              className={cn(
                'relative z-10 transition-colors duration-200',
                activeItem === item.id ? 'text-[var(--accent-primary)]' : 'text-[var(--text-secondary)]'
              )}
            />
          </button>
        ))}
      </nav>
    </>
  )
}
