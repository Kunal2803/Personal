export default function TripLoading() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-10 animate-pulse">
      <div className="h-4 w-24 bg-slate-200 rounded mb-8" />

      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-slate-200 rounded-full" />
          <div className="h-7 w-40 bg-slate-200 rounded" />
        </div>
        <div className="h-4 w-72 bg-slate-100 rounded" />
      </div>

      <div className="flex flex-col gap-10">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="flex flex-col gap-3">
            <div className="h-3 w-48 bg-slate-200 rounded" />
            <div className="rounded-xl border border-slate-200 overflow-hidden">
              {Array.from({ length: 3 }).map((_, j) => (
                <div key={j} className="h-14 border-b border-slate-100 bg-slate-50 last:border-0" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
