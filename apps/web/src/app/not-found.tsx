import Link from "next/link"

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg px-6 py-24 text-center">
      <p className="text-xs font-mono text-slate-400 mb-4">404</p>
      <h1 className="text-2xl font-semibold text-slate-900 mb-2">Page not found</h1>
      <p className="text-sm text-slate-500 mb-8">
        That destination doesn't exist in our database yet.
      </p>
      <Link
        href="/plan"
        className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-700 transition-colors"
      >
        Plan a trip →
      </Link>
    </div>
  )
}
