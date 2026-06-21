import type { ParkingOption } from "@travel-ai/types"

export const LUX_PARKING: (ParkingOption & { label: string; highlight?: string })[] = [
  {
    name: "P1 Official Car Park",
    label: "On-site",
    type: "on-site",
    pricePerDay: 17,
    currency: "EUR",
    highlight: undefined,
  },
  {
    name: "ParkCloud LUX",
    label: "Off-site · Shuttle 10 min",
    type: "off-site",
    pricePerDay: 8,
    shuttleMinutes: 10,
    currency: "EUR",
    highlight: "Best value",
  },
  {
    name: "Park & Fly Bertrange",
    label: "Off-site · Shuttle 15 min",
    type: "off-site",
    pricePerDay: 6,
    shuttleMinutes: 15,
    currency: "EUR",
    highlight: "Cheapest",
  },
  {
    name: "Cactus Park & Fly",
    label: "Off-site · Shuttle 12 min",
    type: "off-site",
    pricePerDay: 7,
    shuttleMinutes: 12,
    currency: "EUR",
    highlight: undefined,
  },
]
