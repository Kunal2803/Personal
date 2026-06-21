import type { Priority, TripOption } from "@travel-ai/types"
import { DestinationCard } from "./_components/DestinationCard"
import Link from "next/link"

const PRIORITY_LABELS: Record<Priority, string> = {
  money: "Saving money",
  "days-off": "Fewer days off",
  balance: "Best balance",
}

type RawWindow = Omit<TripOption["windows"][number], "outbound" | "inbound"> & {
  outbound: string
  inbound: string
}

export default async function ResultsPage({
  searchParams,
}: {
  searchParams: Promise<{ people?: string; priority?: string }>
}) {
  const { people: peopleStr, priority: priorityStr } = await searchParams
  const people = Math.max(1, Math.min(10, Number(peopleStr) || 2))
  const priority = (["money", "days-off", "balance"].includes(priorityStr ?? "")
    ? priorityStr
    : "balance") as Priority

  const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001"
  const res = await fetch(
    `${apiUrl}/api/trips?people=${people}&priority=${encodeURIComponent(priority)}`,
    { cache: "no-store" }
  )
  if (!res.ok) throw new Error(`Trips API returned ${res.status}`)

  const data = (await res.json()) as {
    destinations: Array<{ destination: TripOption["destination"]; windows: RawWindow[] }>
  }

  const trips: TripOption[] = data.destinations.map(({ destination, windows }) => ({
    destination,
    windows: windows.map((w) => ({
      ...w,
      outbound: new Date(w.outbound),
      inbound: new Date(w.inbound),
    })),
  }))

  return (
    <div className="mx-auto max-w-3xl px-6 py-12">

      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <p className="text-xs font-medium text-indigo-600 uppercase tracking-widest mb-1">
            From Luxembourg
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Best trips for you
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            {people} {people === 1 ? "person" : "people"} · {PRIORITY_LABELS[priority]} · Next 4 months
          </p>
        </div>
        <Link
          href="/plan"
          className="text-sm text-slate-400 hover:text-slate-600 transition-colors mt-1"
        >
          ← Change
        </Link>
      </div>

      {/* Results */}
      <div className="flex flex-col gap-4">
        {trips.map((trip, i) => (
          <DestinationCard
            key={trip.destination.id}
            trip={trip}
            people={people}
            priority={priority}
            rank={i + 1}
          />
        ))}
      </div>

      <p className="text-xs text-slate-400 text-center mt-8">
        Prices are estimates based on historical data. Click any option to see the full journey.
      </p>
    </div>
  )
}
