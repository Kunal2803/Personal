import type { DateWindow } from "@travel-ai/types"
import { calcDaysOff } from "./days-off"

const LOOK_AHEAD_MONTHS = 4

// Generates Thu-evening→Sun and Fri→Mon windows across the next 4 months
export function generateDateWindows(baseFlightPrice: number): DateWindow[] {
  const windows: DateWindow[] = []
  const now = new Date()
  const cutoff = new Date(now)
  cutoff.setMonth(cutoff.getMonth() + LOOK_AHEAD_MONTHS)

  const cursor = new Date(now)
  cursor.setDate(cursor.getDate() + 7) // start at least 1 week from now

  while (cursor < cutoff) {
    const day = cursor.getDay()

    // Thursday evening departure → Sunday return
    if (day === 4) {
      const out = new Date(cursor)
      out.setHours(20, 0, 0, 0)
      const ret = new Date(cursor)
      ret.setDate(ret.getDate() + 3)
      ret.setHours(22, 0, 0, 0)

      windows.push({
        outbound: out,
        inbound: ret,
        nights: 3,
        daysOffNeeded: calcDaysOff(out, ret),
        estimatedFlightPrice: baseFlightPrice,
        currency: "EUR",
      })
    }

    // Friday morning departure → Monday return
    if (day === 5) {
      const out = new Date(cursor)
      out.setHours(9, 0, 0, 0)
      const ret = new Date(cursor)
      ret.setDate(ret.getDate() + 3)
      ret.setHours(22, 0, 0, 0)

      windows.push({
        outbound: out,
        inbound: ret,
        nights: 3,
        daysOffNeeded: calcDaysOff(out, ret),
        estimatedFlightPrice: baseFlightPrice,
        currency: "EUR",
      })
    }

    cursor.setDate(cursor.getDate() + 1)
  }

  return windows
}
