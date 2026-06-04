import Dashboard from '@/components/Dashboard'
import ErrorState from '@/components/ErrorState'
import { createClient } from '@/lib/supabase/server'
import { Course } from '@/lib/types'

export default async function Page() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('courses')
    .select('*')
    .order('created_at', { ascending: true })

  if (error) {
    return <ErrorState message="Could not load courses from database." />
  }

  const courses = (data ?? []) as Course[]

  return <Dashboard courses={courses} student={{ name: 'Alex', streak: 7 }} />
}
