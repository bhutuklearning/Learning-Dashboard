import { AlertCircle } from 'lucide-react'

interface ErrorStateProps {
  message?: string
}

export default function ErrorState({ message }: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center h-[60vh] gap-4 text-center px-4">
      <div
        className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center
        border border-red-500/20"
      >
        <AlertCircle size={24} className="text-red-400" />
      </div>
      <div>
        <p className="text-[var(--text-primary)] font-medium">Failed to load dashboard</p>
        <p className="text-[var(--text-muted)] text-sm mt-1">
          {message ?? 'Try refreshing the page'}
        </p>
      </div>
    </div>
  )
}
