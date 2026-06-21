import { LUXEMBOURG_HOLIDAYS } from "./holidays"

const isWeekend = (d: Date) => d.getDay() === 0 || d.getDay() === 6

const isHoliday = (d: Date) =>
  LUXEMBOURG_HOLIDAYS.some(
    (h) =>
      h.getFullYear() === d.getFullYear() &&
      h.getMonth() === d.getMonth() &&
      h.getDate() === d.getDate()
  )

const isNonWorkingDay = (d: Date) => isWeekend(d) || isHoliday(d)

// Evening departure (after 17:00) on a non-working-day-eve doesn't cost a day off
export function calcDaysOff(outbound: Date, inbound: Date): number {
  let daysOff = 0
  const cursor = new Date(outbound)

  // If leaving in the evening (hour >= 17), the departure day is free
  const departureIsEvening = outbound.getHours() >= 17

  if (!isNonWorkingDay(cursor) && !departureIsEvening) {
    daysOff++
  }

  cursor.setDate(cursor.getDate() + 1)

  while (cursor < inbound) {
    if (!isNonWorkingDay(cursor)) daysOff++
    cursor.setDate(cursor.getDate() + 1)
  }

  // Return day — only counts if it's a working day and arriving before end of day
  if (!isNonWorkingDay(inbound) && inbound.getHours() < 20) {
    daysOff++
  }

  return daysOff
}
