export default function ResultsLoading() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-12 animate-pulse">
      <div className="mb-8">
        <div className="h-3 w-32 bg-slate-200 rounded mb-2" />
        <div className="h-7 w-48 bg-slate-200 rounded mb-2" />
        <div className="h-4 w-64 bg-slate-100 rounded" />
      </div>

      <div className="flex flex-col gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    </div>
  )
}

function SkeletonCard() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-100">
        <div className="w-8 h-8 bg-slate-200 rounded-full" />
        <div>
          <div className="h-4 w-32 bg-slate-200 rounded mb-1" />
          <div className="h-3 w-48 bg-slate-100 rounded" />
        </div>
      </div>
      <div className="flex flex-col gap-2 p-4">
        {Array.from({ length: 4 }).map((_, j) => (
          <div key={j} className="h-12 bg-slate-50 rounded-lg border border-slate-100" />
        ))}
      </div>
    </div>
  )
}
