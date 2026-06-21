import type { TripOption } from "@travel-ai/types"
import { DateWindowRow } from "./DateWindowRow"

type Props = {
  trip: TripOption
  people: number
  priority: string
  rank: number
}

export function DestinationCard({ trip, people, priority, rank }: Props) {
  const { destination, windows } = trip
  const bestWindow = windows[0]

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      {/* Card header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{destination.flagEmoji}</span>
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              {destination.name}
              <span className="ml-2 text-sm font-normal text-slate-400">
                {destination.country}
              </span>
            </h2>
            {bestWindow && (
              <p className="text-xs text-slate-500 mt-0.5">
                From{" "}
                <span className="font-medium text-slate-700">
                  €{bestWindow.estimatedFlightPrice}/pp
                </span>{" "}
                · {bestWindow.daysOffNeeded === 0 ? "0 days off needed" : `min ${bestWindow.daysOffNeeded} day off`}
              </p>
            )}
          </div>
        </div>

        <span className="text-xs font-mono text-slate-300">#{rank}</span>
      </div>

      {/* Date windows */}
      <div className="flex flex-col gap-2 p-4">
        {windows.map((w, i) => (
          <DateWindowRow
            key={i}
            window={w}
            destinationId={destination.id}
            people={people}
            priority={priority}
          />
        ))}
      </div>
    </div>
  )
}
