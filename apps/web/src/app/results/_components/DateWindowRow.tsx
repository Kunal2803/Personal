import Link from "next/link"
import { formatDate, formatCurrency } from "@travel-ai/utils"
import type { ScoredDateWindow } from "@travel-ai/types"

type Props = {
  window: ScoredDateWindow
  destinationId: string
  people: number
  priority: string
}

export function DateWindowRow({ window: w, destinationId, people, priority }: Props) {
  const params = new URLSearchParams({
    out: w.outbound.toISOString(),
    back: w.inbound.toISOString(),
    people: String(people),
    priority,
  })

  const isEveningDep = w.outbound.getHours() >= 17
  const daysOffLabel =
    w.daysOffNeeded === 0
      ? "0 days off"
      : w.daysOffNeeded === 1
      ? "1 day off"
      : `${w.daysOffNeeded} days off`

  return (
    <Link
      href={`/trip/${destinationId}?${params}`}
      className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50 px-4 py-3 hover:border-indigo-200 hover:bg-indigo-50 transition-colors group"
    >
      <div className="flex items-center gap-4">
        <div className="flex flex-col">
          <span className="text-sm font-medium text-slate-800">
            {formatDate(w.outbound)}
            {isEveningDep && (
              <span className="ml-1 text-xs text-slate-400">eve</span>
            )}{" "}
            → {formatDate(w.inbound)}
          </span>
          <span className="text-xs text-slate-500 mt-0.5">
            {w.nights} nights
          </span>
        </div>

        <div className="hidden sm:flex items-center gap-1.5">
          <span
            className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
              w.daysOffNeeded === 0
                ? "bg-green-100 text-green-700"
                : w.daysOffNeeded === 1
                ? "bg-yellow-100 text-yellow-700"
                : "bg-slate-100 text-slate-600"
            }`}
          >
            {daysOffLabel}
          </span>
          {w.daysOffNeeded === 0 && (
            <span className="text-xs text-green-600">✓ no time off needed</span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="text-sm font-semibold text-slate-900">
            {formatCurrency(w.estimatedFlightPrice, "EUR")}
          </p>
          <p className="text-xs text-slate-400">per person</p>
        </div>
        <span className="text-slate-300 group-hover:text-indigo-400 transition-colors">→</span>
      </div>
    </Link>
  )
}
