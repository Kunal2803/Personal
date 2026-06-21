import { notFound } from "next/navigation"
import Link from "next/link"
import { formatDate } from "@travel-ai/utils"
import { calcDaysOff } from "@travel-ai/utils"
import { getDestination } from "@travel-ai/utils"
import { AirportTransfer } from "./_components/AirportTransfer"
import { FlightOptions } from "./_components/FlightOptions"
import { AtDestination } from "./_components/AtDestination"
import { TripSummary } from "./_components/TripSummary"

export default async function TripDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ destination: string }>
  searchParams: Promise<{
    out?: string
    back?: string
    people?: string
    priority?: string
  }>
}) {
  const { destination: destinationId } = await params
  const { out, back, people: peopleStr, priority } = await searchParams

  const destination = getDestination(destinationId)
  if (!destination) notFound()

  const outbound = out ? new Date(out) : new Date()
  const inbound = back ? new Date(back) : new Date()
  const people = Math.max(1, Math.min(10, Number(peopleStr) || 2))
  const nights = Math.round((inbound.getTime() - outbound.getTime()) / (1000 * 60 * 60 * 24))
  const daysOff = calcDaysOff(outbound, inbound)

  const cheapestFlight = destination.flightOptions.find((f) => f.type === "cheapest")
  const cheapestFlightPrice = Math.round(
    destination.baseFlightPrice * (cheapestFlight?.priceMultiplier ?? 0.75)
  )

  const resultsParams = new URLSearchParams({ people: String(people), priority: priority ?? "balance" })

  return (
    <div className="mx-auto max-w-2xl px-6 py-10">

      {/* Back */}
      <Link
        href={`/results?${resultsParams}`}
        className="inline-flex items-center gap-1 text-sm text-slate-400 hover:text-slate-600 transition-colors mb-8"
      >
        ← Back to results
      </Link>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-1">
          <span className="text-3xl">{destination.flagEmoji}</span>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            {destination.name}
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-sm text-slate-500">
          <span>{formatDate(outbound)} → {formatDate(inbound)}</span>
          <span>·</span>
          <span>{nights} nights</span>
          <span>·</span>
          <span>{people} {people === 1 ? "person" : "people"}</span>
          <span>·</span>
          <span
            className={`font-medium ${daysOff === 0 ? "text-green-600" : "text-slate-700"}`}
          >
            {daysOff === 0 ? "0 days off needed" : `${daysOff} day${daysOff > 1 ? "s" : ""} off`}
          </span>
        </div>
      </div>

      {/* Sections */}
      <div className="flex flex-col gap-10">
        <AirportTransfer nights={nights} />

        <FlightOptions
          outbound={outbound}
          flightOptions={destination.flightOptions}
          baseFlightPrice={destination.baseFlightPrice}
        />

        <AtDestination
          destinationName={destination.name}
          hotel={destination.hotel}
          nights={nights}
        />

        <TripSummary
          flightPrice={cheapestFlightPrice}
          hotelPrice={destination.hotel.outsideCenter}
          nights={nights}
          people={people}
          parkingNights={nights}
        />
      </div>

      {/* Why this trip */}
      <div className="mt-10 rounded-xl border border-indigo-100 bg-indigo-50 px-5 py-4">
        <p className="text-xs font-semibold text-indigo-600 uppercase tracking-widest mb-1">
          Why this trip works
        </p>
        <p className="text-sm text-slate-700 leading-relaxed">
          {outbound.getHours() >= 17
            ? `Evening departure means you don't need to take time off on ${formatDate(outbound)}. `
            : ""}
          {destination.name} is one of Europe's best value destinations right now.
          {daysOff === 0
            ? " This window uses the weekend perfectly — zero days off needed."
            : ` With just ${daysOff} day${daysOff > 1 ? "s" : ""} off, you get ${nights} full nights there.`}
        </p>
      </div>

      {/* Navigation */}
      <div className="mt-6 flex gap-3">
        <Link
          href={`/results?${resultsParams}`}
          className="flex-1 text-center rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors"
        >
          ← See other destinations
        </Link>
      </div>
    </div>
  )
}
