export function formatCurrency(amount: number, currency = "EUR"): string {
  return new Intl.NumberFormat("en-LU", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
  }).format(date)
}
