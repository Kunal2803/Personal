import type { DateWindow, Priority, ScoredDateWindow } from "@travel-ai/types"

const WEIGHTS: Record<Priority, { price: number; daysOff: number }> = {
  money:      { price: 0.8, daysOff: 0.2 },
  "days-off": { price: 0.2, daysOff: 0.8 },
  balance:    { price: 0.5, daysOff: 0.5 },
}

export function scoreWindows(
  windows: DateWindow[],
  priority: Priority
): ScoredDateWindow[] {
  const { price: pw, daysOff: dw } = WEIGHTS[priority]

  const maxPrice = Math.max(...windows.map((w) => w.estimatedFlightPrice))
  const maxDays  = Math.max(...windows.map((w) => w.daysOffNeeded || 1))

  return windows
    .map((w) => ({
      ...w,
      score:
        pw * (1 - w.estimatedFlightPrice / maxPrice) +
        dw * (1 - (w.daysOffNeeded || 0) / maxDays),
    }))
    .sort((a, b) => b.score - a.score)
}
