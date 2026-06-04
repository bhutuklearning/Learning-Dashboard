'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import * as Icons from 'lucide-react'
import { Course, Student } from '@/lib/types'
import Sidebar from '@/components/Sidebar'
import HeroTile from '@/components/HeroTile'
import StatsTile from '@/components/StatsTile'
import CourseCard from '@/components/CourseCard'
import ActivityTile from '@/components/ActivityTile'
import { cn } from '@/lib/utils'

interface DashboardProps {
  courses: Course[]
  student: Student
}

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.05,
    },
  },
}

const tileVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring' as const, stiffness: 260, damping: 24 },
  },
}

export default function Dashboard({ courses, student }: DashboardProps) {
  const [activeTab, setActiveTab] = useState('home')
  const [studentData, setStudentData] = useState<Student>(student)
  const [activeCourses, setActiveCourses] = useState<Course[]>(courses)

  // Sub-views state management for interactive testing
  const [search, setSearch] = useState('')
  const [newTitle, setNewTitle] = useState('')
  const [newProgress, setNewProgress] = useState(0)

  // Settings tab form state
  const [nameInput, setNameInput] = useState(student.name)
  const [streakInput, setStreakInput] = useState(student.streak)
  const [savedStatus, setSavedStatus] = useState(false)

  // Synchronize state when settings form is submitted
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault()
    setStudentData({
      name: nameInput,
      streak: Number(streakInput)
    })
    setSavedStatus(true)
    setTimeout(() => setSavedStatus(false), 3000)
  }

  // Handle adding a course mock card
  const handleAddCourse = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newTitle.trim()) return
    const newCourse: Course = {
      id: Math.random().toString(),
      title: newTitle,
      progress: Math.min(100, Math.max(0, newProgress)),
      icon_name: ['Code2', 'Server', 'FileCode', 'Layers'][Math.floor(Math.random() * 4)],
      created_at: new Date().toISOString()
    }
    setActiveCourses([newCourse, ...activeCourses])
    setNewTitle('')
    setNewProgress(0)
  }

  // Handle deleting a course mock card
  const handleDeleteCourse = (id: string) => {
    setActiveCourses(activeCourses.filter(c => c.id !== id))
  }

  // Filter courses by search input
  const filteredCourses = activeCourses.filter(c => 
    c.title.toLowerCase().includes(search.toLowerCase())
  )

  const averageProgress = activeCourses.length
    ? Math.round(activeCourses.reduce((sum, c) => sum + c.progress, 0) / activeCourses.length)
    : 0

  const milestones = [
    { name: 'Rookie Coder', desc: 'Complete your first course setup', completed: true },
    { name: 'Streak Master', desc: 'Reach a 7-day learning streak', completed: studentData.streak >= 7 },
    { name: 'React Guru', desc: 'Finish "Advanced React Patterns"', completed: activeCourses.some(c => c.title.includes('React') && c.progress >= 75) },
    { name: 'Supabase Pioneer', desc: 'Secure database storage connection', completed: true },
  ]

  const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  const plannerEvents = [
    { day: 'Mon', title: 'React Hooks Deep Dive', time: '10:00 AM' },
    { day: 'Wed', title: 'System Design Mock', time: '2:00 PM' },
    { day: 'Thu', title: 'Supabase SQL Lab', time: '4:30 PM' },
    { day: 'Fri', title: 'Next.js App Build', time: '11:00 AM' },
  ]

  return (
    <div className="flex h-screen overflow-hidden bg-[var(--bg-base)]">
      <Sidebar activeItem={activeTab} setActiveItem={setActiveTab} />
      <main className="flex-1 overflow-y-auto hide-scrollbar">
        <div className="p-6 lg:p-8 pb-24 md:pb-8">
          {activeTab === 'home' && (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 md:grid-cols-8 lg:grid-cols-12 gap-4"
            >
              <motion.article
                variants={tileVariants}
                className="col-span-1 md:col-span-5 lg:col-span-8"
              >
                <HeroTile student={studentData} />
              </motion.article>

              <motion.article
                variants={tileVariants}
                className="col-span-1 md:col-span-3 lg:col-span-4"
              >
                <StatsTile streak={studentData.streak} />
              </motion.article>

              {activeCourses.map((course, index) => (
                <motion.article
                  key={course.id}
                  variants={tileVariants}
                  className="col-span-1 md:col-span-4 lg:col-span-3"
                >
                  <CourseCard course={course} index={index} />
                </motion.article>
              ))}

              <motion.article
                variants={tileVariants}
                className="col-span-1 md:col-span-8 lg:col-span-8"
              >
                <ActivityTile />
              </motion.article>
            </motion.div>
          )}

          {activeTab === 'courses' && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              className="space-y-6"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-[var(--text-primary)]">My Courses</h2>
                  <p className="text-sm text-[var(--text-secondary)]">Manage and track your active learning curriculum</p>
                </div>
                <div className="relative w-full md:w-80">
                  <Icons.Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
                  <input
                    type="text"
                    placeholder="Search courses..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 text-sm bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-active)] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-8">
                  {filteredCourses.length === 0 ? (
                    <div className="flex flex-col items-center justify-center p-12 bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-2xl">
                      <Icons.BookOpen size={40} className="text-[var(--text-muted)] mb-3" />
                      <p className="text-sm text-[var(--text-secondary)]">No courses found matching your query.</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {filteredCourses.map((course, idx) => (
                        <div key={course.id} className="relative group">
                          <CourseCard course={course} index={idx} />
                          <button
                            onClick={() => handleDeleteCourse(course.id)}
                            className="absolute top-4 right-4 z-20 p-1.5 rounded-lg bg-red-950/40 border border-red-500/20 text-red-400 opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-red-900/50"
                            title="Delete mock course"
                          >
                            <Icons.Trash size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="lg:col-span-4">
                  <div className="relative rounded-2xl p-[1px] bg-[var(--border-subtle)] overflow-hidden">
                    <div className="rounded-[15px] bg-[var(--bg-card)] p-5 grain-overlay">
                      <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                        <Icons.Plus size={16} className="text-[var(--accent-primary)]" />
                        Add Mock Course
                      </h3>
                      <form onSubmit={handleAddCourse} className="space-y-4">
                        <div>
                          <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1">Course Title</label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Docker Fundamentals"
                            value={newTitle}
                            onChange={(e) => setNewTitle(e.target.value)}
                            className="w-full px-3 py-2 text-sm bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-lg text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-active)] transition-colors"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1">Initial Progress ({newProgress}%)</label>
                          <input
                            type="range"
                            min="0"
                            max="100"
                            value={newProgress}
                            onChange={(e) => setNewProgress(Number(e.target.value))}
                            className="w-full accent-[var(--accent-primary)]"
                          />
                        </div>
                        <button
                          type="submit"
                          className="w-full py-2 px-4 rounded-lg text-sm font-semibold bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] text-white hover:opacity-90 transition-opacity"
                        >
                          Create Course
                        </button>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'progress' && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              className="space-y-6"
            >
              <div>
                <h2 className="text-2xl font-bold text-[var(--text-primary)]">Learning Progress</h2>
                <p className="text-sm text-[var(--text-secondary)]">Analyze your learning history and achievements</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="relative rounded-2xl p-[1px] bg-[var(--border-subtle)] overflow-hidden">
                  <div className="rounded-[15px] bg-[var(--bg-card)] p-5 grain-overlay">
                    <span className="text-xs text-[var(--text-muted)] font-medium uppercase tracking-wider">Average Progress</span>
                    <div className="flex items-baseline gap-2 mt-2">
                      <span className="text-3xl font-bold text-[var(--text-primary)]">{averageProgress}%</span>
                      <Icons.TrendingUp size={16} className="text-[var(--accent-primary)]" />
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] mt-2">Across all active database rows</p>
                  </div>
                </div>

                <div className="relative rounded-2xl p-[1px] bg-[var(--border-subtle)] overflow-hidden">
                  <div className="rounded-[15px] bg-[var(--bg-card)] p-5 grain-overlay">
                    <span className="text-xs text-[var(--text-muted)] font-medium uppercase tracking-wider">Active Modules</span>
                    <div className="flex items-baseline gap-2 mt-2">
                      <span className="text-3xl font-bold text-[var(--text-primary)]">{activeCourses.length}</span>
                      <Icons.BookOpen size={16} className="text-violet-400" />
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] mt-2">Currently fetched from Supabase</p>
                  </div>
                </div>

                <div className="relative rounded-2xl p-[1px] bg-[var(--border-subtle)] overflow-hidden">
                  <div className="rounded-[15px] bg-[var(--bg-card)] p-5 grain-overlay">
                    <span className="text-xs text-[var(--text-muted)] font-medium uppercase tracking-wider">Streak Status</span>
                    <div className="flex items-baseline gap-2 mt-2">
                      <span className="text-3xl font-bold text-[var(--text-primary)]">{studentData.streak} days</span>
                      <Icons.Flame size={16} className="text-orange-400" />
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] mt-2">Daily commitment target active</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-8">
                  <ActivityTile />
                </div>

                <div className="lg:col-span-4 space-y-4">
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">Achievements & Milestones</h3>
                  <div className="space-y-3">
                    {milestones.map((m, i) => (
                      <div
                        key={i}
                        className={cn(
                          'flex items-center gap-3 p-3 rounded-xl border transition-colors duration-200',
                          m.completed 
                            ? 'bg-indigo-950/20 border-[var(--border-active)]' 
                            : 'bg-[var(--bg-card)] border-[var(--border-subtle)]'
                        )}
                      >
                        <div
                          className={cn(
                            'w-8 h-8 rounded-lg flex items-center justify-center border',
                            m.completed
                              ? 'bg-[var(--accent-glow)] border-[var(--border-active)] text-[var(--accent-primary)]'
                              : 'bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-muted)]'
                          )}
                        >
                          <Icons.Award size={16} />
                        </div>
                        <div>
                          <h4 className={cn('text-xs font-semibold', m.completed ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)]')}>{m.name}</h4>
                          <p className="text-[10px] text-[var(--text-muted)] mt-0.5">{m.desc}</p>
                        </div>
                        {m.completed && (
                          <Icons.CheckCircle2 size={14} className="ml-auto text-[var(--accent-primary)]" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'calendar' && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              className="space-y-6"
            >
              <div>
                <h2 className="text-2xl font-bold text-[var(--text-primary)]">Study Planner</h2>
                <p className="text-sm text-[var(--text-secondary)]">Schedule your weekly lectures and project reviews</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-7 gap-4">
                {daysOfWeek.map((day) => {
                  const events = plannerEvents.filter(e => e.day === day)
                  return (
                    <div
                      key={day}
                      className="relative rounded-xl p-[1px] bg-[var(--border-subtle)] overflow-hidden min-h-48"
                    >
                      <div className="rounded-[11px] bg-[var(--bg-card)] p-3 h-full flex flex-col grain-overlay">
                        <span className="text-xs font-semibold text-[var(--text-secondary)] border-b border-[var(--border-subtle)] pb-2 mb-2 block">{day}</span>
                        <div className="flex-1 space-y-2">
                          {events.length === 0 ? (
                            <span className="text-[10px] text-[var(--text-muted)] block mt-4 text-center">No study tasks</span>
                          ) : (
                            events.map((e, idx) => (
                              <div
                                key={idx}
                                className="p-2 rounded-lg bg-indigo-950/30 border border-indigo-500/20 text-left"
                              >
                                <h4 className="text-[10px] font-semibold text-[var(--text-primary)] line-clamp-2">{e.title}</h4>
                                <span className="text-[8px] text-[var(--text-muted)] mt-1 block flex items-center gap-1">
                                  <Icons.Clock size={8} /> {e.time}
                                </span>
                              </div>
                            ))
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </motion.div>
          )}

          {activeTab === 'settings' && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              className="max-w-xl space-y-6"
            >
              <div>
                <h2 className="text-2xl font-bold text-[var(--text-primary)]">Account Settings</h2>
                <p className="text-sm text-[var(--text-secondary)]">Manage your mock user credentials and settings</p>
              </div>

              <div className="relative rounded-2xl p-[1px] bg-[var(--border-subtle)] overflow-hidden">
                <div className="rounded-[15px] bg-[var(--bg-card)] p-6 grain-overlay">
                  <form onSubmit={handleSaveSettings} className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">Student Name</label>
                      <input
                        type="text"
                        required
                        value={nameInput}
                        onChange={(e) => setNameInput(e.target.value)}
                        className="w-full px-3 py-2 text-sm bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-lg text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-active)] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">Learning Streak (Days)</label>
                      <input
                        type="number"
                        min="0"
                        value={streakInput}
                        onChange={(e) => setStreakInput(Number(e.target.value))}
                        className="w-full px-3 py-2 text-sm bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-lg text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-active)] transition-colors"
                      />
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="submit"
                        className="py-2 px-5 rounded-lg text-sm font-semibold bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] text-white hover:opacity-90 transition-opacity"
                      >
                        Save Profile
                      </button>
                      {savedStatus && (
                        <span className="text-xs text-[var(--accent-primary)] flex items-center gap-1">
                          <Icons.CheckCircle2 size={12} /> Profile saved successfully!
                        </span>
                      )}
                    </div>
                  </form>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  )
}
