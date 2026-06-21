"use client"

import Link from "next/link"
import { useEffect } from "react"

export default function ResultsError({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string }
  unstable_retry: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="mx-auto max-w-lg px-6 py-24 text-center">
      <p className="text-xs font-mono text-slate-400 mb-4">error</p>
      <h2 className="text-xl font-semibold text-slate-900 mb-2">
        Couldn't load destinations
      </h2>
      <p className="text-sm text-slate-500 mb-8">
        Something went wrong while generating your trip options. Try again or change your preferences.
      </p>
      <div className="flex items-center justify-center gap-3">
        <button
          onClick={unstable_retry}
          className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-700 transition-colors"
        >
          Try again
        </button>
        <Link
          href="/plan"
          className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
        >
          Change preferences
        </Link>
      </div>
    </div>
  )
}
