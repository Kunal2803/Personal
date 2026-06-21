import { formatCurrency } from "@travel-ai/utils"

type Props = {
  flightPrice: number
  hotelPrice: number
  nights: number
  people: number
  parkingNights: number
}

export function TripSummary({ flightPrice, hotelPrice, nights, people, parkingNights }: Props) {
  const flights = flightPrice * people
  const hotel = hotelPrice * nights
  const parking = 8 * parkingNights
  const localTransport = 12 * people
  const total = flights + hotel + parking + localTransport
  const perPerson = Math.round(total / people)

  const rows = [
    { label: `Flights (${people} ${people === 1 ? "person" : "people"})`, value: flights },
    { label: `Hotel outside centre (${nights} nights)`, value: hotel },
    { label: `Parking — ParkCloud (${parkingNights} nights)`, value: parking },
    { label: "Local transport (est.)", value: localTransport },
  ]

  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-sm font-semibold uppercase tracking-widest text-slate-400">
        Total estimate
      </h2>

      <div className="rounded-xl border border-slate-200 overflow-hidden">
        <div className="divide-y divide-slate-100">
          {rows.map((row) => (
            <div key={row.label} className="flex items-center justify-between px-4 py-3">
              <span className="text-sm text-slate-600">{row.label}</span>
              <span className="text-sm font-medium text-slate-900">
                {formatCurrency(row.value, "EUR")}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between px-4 py-4 bg-slate-50 border-t border-slate-200">
          <div>
            <p className="text-sm font-semibold text-slate-900">Total</p>
            <p className="text-xs text-slate-400 mt-0.5">{formatCurrency(perPerson, "EUR")} per person</p>
          </div>
          <p className="text-xl font-bold text-slate-900">{formatCurrency(total, "EUR")}</p>
        </div>
      </div>

      <p className="text-xs text-slate-400">
        All prices are estimates. Flight and hotel prices will vary at time of booking.
      </p>
    </section>
  )
}
