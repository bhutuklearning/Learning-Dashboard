import { Course, Student } from './types'

export const mockStudent: Student = {
  name: 'Alex',
  streak: 7,
}

export const mockCourses: Course[] = [
  {
    id: '1',
    title: 'Advanced React Patterns',
    progress: 75,
    icon_name: 'Code2',
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'System Design Fundamentals',
    progress: 45,
    icon_name: 'Server',
    created_at: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'TypeScript Deep Dive',
    progress: 90,
    icon_name: 'FileCode',
    created_at: new Date().toISOString(),
  },
  {
    id: '4',
    title: 'Next.js App Router',
    progress: 60,
    icon_name: 'Layers',
    created_at: new Date().toISOString(),
  },
]
