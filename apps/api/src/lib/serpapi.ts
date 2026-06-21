const API_BASE = "https://serpapi.com/search.json"
const ACCOUNT_API = "https://serpapi.com/account"
const CACHE_TTL_MS = 24 * 60 * 60 * 1000

interface SerpApiDestination {
  destination_airport?: { code: string }
  flight_price?: number
}

interface SerpApiResponse {
  error?: string
  search_metadata?: { status: string }
  destinations?: SerpApiDestination[]
}

interface SerpApiAccount {
  plan_searches_left: number
  total_searches_left: number
}

let cache: { prices: Map<string, number>; cachedAt: number } | null = null

export async function getFlightPricesFromLUX(): Promise<Map<string, number>> {
  if (cache && Date.now() - cache.cachedAt < CACHE_TTL_MS) {
    return cache.prices
  }

  const apiKey = process.env.SERPAPI_API_KEY
  if (!apiKey) throw new Error("SERPAPI_API_KEY must be set")

  const url = new URL(API_BASE)
  url.searchParams.set("engine", "google_travel_explore")
  url.searchParams.set("departure_id", "LUX")
  url.searchParams.set("type", "1")            // round trip
  url.searchParams.set("travel_duration", "1") // weekend (Thu→Sun / Fri→Mon) — matches our date windows
  url.searchParams.set("adults", "1")          // price per person
  url.searchParams.set("currency", "EUR")
  url.searchParams.set("hl", "en")
  url.searchParams.set("gl", "lu")             // Luxembourg locale
  url.searchParams.set("api_key", apiKey)

  const res = await fetch(url.toString())
  if (!res.ok) throw new Error(`SerpApi HTTP error: ${res.status}`)

  const data = (await res.json()) as SerpApiResponse

  // SerpApi can return HTTP 200 with an error body (e.g. invalid key, quota exceeded)
  if (data.error) throw new Error(`SerpApi error: ${data.error}`)

  const prices = new Map<string, number>()
  for (const item of data.destinations ?? []) {
    const code = item.destination_airport?.code
    const price = item.flight_price
    if (code && typeof price === "number") {
      prices.set(code, price)
    }
  }

  cache = { prices, cachedAt: Date.now() }
  return prices
}

// Free to call — does not count against monthly quota
export async function getRemainingCredits(): Promise<number> {
  const apiKey = process.env.SERPAPI_API_KEY
  if (!apiKey) return -1

  const res = await fetch(`${ACCOUNT_API}?api_key=${apiKey}`)
  if (!res.ok) return -1

  const data = (await res.json()) as SerpApiAccount
  return data.total_searches_left
}
