import type { FastifyInstance } from "fastify"
import type { TripInput, TripOption } from "@travel-ai/types"
import { generateDateWindows, scoreWindows, DESTINATIONS } from "@travel-ai/utils"
import { getFlightPricesFromLUX, getRemainingCredits } from "../lib/serpapi.js"

export async function tripsRoute(app: FastifyInstance) {
  app.get<{ Querystring: { people?: string; priority?: string } }>(
    "/trips",
    async (request, reply) => {
      const people = Math.max(1, Math.min(10, parseInt(request.query.people ?? "2", 10)))
      const priority = (request.query.priority ?? "balance") as TripInput["priority"]

      let livePrices = new Map<string, number>()
      try {
        livePrices = await getFlightPricesFromLUX()
        const creditsLeft = await getRemainingCredits()
        if (creditsLeft !== -1 && creditsLeft < 50) {
          app.log.warn({ creditsLeft }, "SerpApi quota running low")
        }
      } catch (err) {
        app.log.warn({ err }, "SerpApi unavailable, using static flight prices")
      }

      const results: TripOption[] = DESTINATIONS.map((dest) => {
        const livePrice = livePrices.get(dest.iataCode)
        const basePrice = livePrice ?? dest.baseFlightPrice

        const rawWindows = generateDateWindows(basePrice)
        const windows = scoreWindows(rawWindows, priority).slice(0, 4)

        const { baseFlightPrice: _base, flightOptions: _opts, ...destination } = dest
        return { destination, windows }
      })

      // Sort by best window score descending
      results.sort((a, b) => {
        const topA = a.windows[0]?.score ?? 0
        const topB = b.windows[0]?.score ?? 0
        return topB - topA
      })

      return reply.send({ people, priority, destinations: results })
    }
  )
}
