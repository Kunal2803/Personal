import { formatCurrency, formatDate } from "@travel-ai/utils"
import type { FlightOption } from "@travel-ai/types"

type Props = {
  outbound: Date
  flightOptions: FlightOption[]
  baseFlightPrice: number
}

const TYPE_META = {
  cheapest:    { label: "Cheapest",     icon: "💰", color: "text-green-600"  },
  comfortable: { label: "Comfortable",  icon: "🛋",  color: "text-blue-600"   },
  fastest:     { label: "Fastest",      icon: "⚡",  color: "text-indigo-600" },
}

export function FlightOptions({ outbound, flightOptions, baseFlightPrice }: Props) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-sm font-semibold uppercase tracking-widest text-slate-400">
        Flights from Luxembourg (LUX)
      </h2>
      <p className="text-xs text-slate-400 -mt-2">
        {formatDate(outbound)} · Departure {outbound.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}
      </p>

      <div className="flex flex-col gap-3">
        {flightOptions.map((flight) => {
          const meta = TYPE_META[flight.type]
          const price = Math.round(baseFlightPrice * flight.priceMultiplier)

          return (
            <div
              key={flight.type}
              className="rounded-xl border border-slate-200 px-4 py-3.5 flex items-center justify-between gap-4"
            >
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <span className="text-base">{meta.icon}</span>
                  <span className={`text-xs font-semibold uppercase tracking-wide ${meta.color}`}>
                    {meta.label}
                  </span>
                </div>
                <p className="text-sm font-medium text-slate-800">{flight.airline}</p>
                <p className="text-xs text-slate-400">
                  Departs {flight.departure} · {flight.duration}
                  {flight.stops === 0 ? " · Direct" : ` · ${flight.stops} stop`}
                </p>
              </div>

              <div className="flex flex-col items-end gap-2 shrink-0">
                <div className="text-right">
                  <p className="text-base font-semibold text-slate-900">
                    {formatCurrency(price, "EUR")}
                  </p>
                  <p className="text-xs text-slate-400">per person</p>
                </div>
                <a
                  href={flight.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-indigo-600 hover:text-indigo-700 transition-colors"
                >
                  Book ↗
                </a>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
