import { LUX_PARKING } from "@/data/parking"
import { formatCurrency } from "@travel-ai/utils"

type Props = {
  nights: number
}

export function AirportTransfer({ nights }: Props) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-sm font-semibold uppercase tracking-widest text-slate-400">
        Getting to Luxembourg Airport
      </h2>

      {/* Drive & Park */}
      <div className="rounded-xl border border-slate-200 overflow-hidden">
        <div className="bg-slate-50 px-4 py-2.5 border-b border-slate-200">
          <span className="text-xs font-semibold text-slate-600">🚗 Drive & Park</span>
        </div>
        <div className="divide-y divide-slate-100">
          {LUX_PARKING.map((p) => (
            <div key={p.name} className="flex items-center justify-between px-4 py-3">
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-slate-800">{p.name}</span>
                  {p.highlight && (
                    <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-600">
                      {p.highlight}
                    </span>
                  )}
                </div>
                <span className="text-xs text-slate-400 mt-0.5">{p.label}</span>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-slate-900">
                  {formatCurrency(p.pricePerDay * nights, p.currency)}
                </p>
                <p className="text-xs text-slate-400">{nights} nights</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Public Transport */}
      <div className="rounded-xl border border-slate-200 px-4 py-3 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-slate-800">🚌 Bus 29 — City Centre → Airport</span>
            <span className="rounded-full bg-green-50 px-2 py-0.5 text-xs font-medium text-green-600">
              Free in Luxembourg
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">25 min · Runs every 20 min</p>
        </div>
        <div className="text-right">
          <p className="text-sm font-semibold text-slate-900">€0</p>
        </div>
      </div>

      {/* Drop-off */}
      <div className="rounded-xl border border-slate-200 px-4 py-3 flex items-center justify-between">
        <div>
          <span className="text-sm font-medium text-slate-800">🚗 Drop-off</span>
          <p className="text-xs text-slate-400 mt-0.5">Terminal A drop-off zone · Free for 10 min</p>
        </div>
        <p className="text-sm font-semibold text-slate-900">€0</p>
      </div>
    </section>
  )
}
