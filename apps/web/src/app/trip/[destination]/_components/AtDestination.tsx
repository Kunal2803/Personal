import { formatCurrency } from "@travel-ai/utils"
import type { HotelEstimate } from "@travel-ai/types"

type Props = {
  destinationName: string
  hotel: HotelEstimate
  nights: number
}

export function AtDestination({ destinationName, hotel, nights }: Props) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-sm font-semibold uppercase tracking-widest text-slate-400">
        At {destinationName}
      </h2>

      {/* Local transport */}
      <div className="rounded-xl border border-slate-200 overflow-hidden">
        <div className="bg-slate-50 px-4 py-2.5 border-b border-slate-200">
          <span className="text-xs font-semibold text-slate-600">🚇 Airport → City Centre</span>
        </div>
        <div className="divide-y divide-slate-100">
          <div className="flex items-center justify-between px-4 py-3">
            <div>
              <p className="text-sm text-slate-800">Metro / Express Train</p>
              <p className="text-xs text-slate-400 mt-0.5">~30–40 min · Recommended</p>
            </div>
            <p className="text-sm text-slate-600">~{formatCurrency(3, hotel.currency)}/pp</p>
          </div>
          <div className="flex items-center justify-between px-4 py-3">
            <div>
              <p className="text-sm text-slate-800">Taxi / Rideshare</p>
              <p className="text-xs text-slate-400 mt-0.5">~20 min · Door to door</p>
            </div>
            <p className="text-sm text-slate-600">~{formatCurrency(20, hotel.currency)} total</p>
          </div>
        </div>
      </div>

      {/* Hotel */}
      <div className="rounded-xl border border-slate-200 overflow-hidden">
        <div className="bg-slate-50 px-4 py-2.5 border-b border-slate-200">
          <span className="text-xs font-semibold text-slate-600">🏨 Hotel estimate · {nights} nights</span>
        </div>
        <div className="divide-y divide-slate-100">
          <div className="flex items-center justify-between px-4 py-3">
            <div>
              <p className="text-sm text-slate-800">City centre (3★)</p>
              <p className="text-xs text-slate-400 mt-0.5">Walkable to main sights</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-slate-900">
                {formatCurrency(hotel.cityCenter * nights, hotel.currency)}
              </p>
              <p className="text-xs text-slate-400">
                {formatCurrency(hotel.cityCenter, hotel.currency)}/night
              </p>
            </div>
          </div>
          <div className="flex items-center justify-between px-4 py-3">
            <div>
              <div className="flex items-center gap-2">
                <p className="text-sm text-slate-800">Outside centre (3★)</p>
                <span className="rounded-full bg-green-50 px-2 py-0.5 text-xs font-medium text-green-600">
                  Budget pick
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">20–30 min by metro</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-slate-900">
                {formatCurrency(hotel.outsideCenter * nights, hotel.currency)}
              </p>
              <p className="text-xs text-slate-400">
                {formatCurrency(hotel.outsideCenter, hotel.currency)}/night
              </p>
            </div>
          </div>
        </div>
        <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-200">
          <a
            href="https://booking.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-indigo-600 hover:text-indigo-700"
          >
            Search on Booking.com ↗
          </a>
        </div>
      </div>
    </section>
  )
}
