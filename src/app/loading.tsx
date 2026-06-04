export default function SkeletonDashboard() {
  return (
    <div className="flex h-screen overflow-hidden bg-[var(--bg-base)]">
      <aside
        className="hidden md:flex w-16 lg:w-60 h-full shrink-0 bg-[var(--bg-surface)] skeleton-pulse rounded-none border-r border-[var(--border-subtle)]"
        aria-hidden
      />
      <main className="flex-1 overflow-y-auto hide-scrollbar p-6 lg:p-8 pb-24 md:pb-8">
        <div className="grid grid-cols-1 md:grid-cols-8 lg:grid-cols-12 gap-4">
          <div
            className="col-span-1 md:col-span-5 lg:col-span-8 h-48 rounded-2xl bg-[var(--bg-surface)] skeleton-pulse"
            aria-hidden
          />
          <div
            className="col-span-1 md:col-span-3 lg:col-span-4 h-48 rounded-2xl bg-[var(--bg-surface)] skeleton-pulse"
            aria-hidden
          />
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="col-span-1 md:col-span-4 lg:col-span-3 h-44 rounded-2xl bg-[var(--bg-surface)] skeleton-pulse"
              aria-hidden
            />
          ))}
          <div
            className="col-span-1 md:col-span-8 lg:col-span-8 h-40 rounded-2xl bg-[var(--bg-surface)] skeleton-pulse"
            aria-hidden
          />
        </div>
      </main>
    </div>
  )
}
