export type Priority = "money" | "days-off" | "balance"

export type HotelEstimate = {
  cityCenter: number
  outsideCenter: number
  currency: string
}

export type Destination = {
  id: string
  name: string
  country: string
  iataCode: string
  flagEmoji: string
  hotel: HotelEstimate
  attractiveness: number
}

export type FlightOption = {
  type: "cheapest" | "comfortable" | "fastest"
  airline: string
  departure: string
  duration: string
  stops: number
  priceMultiplier: number
  bookingUrl: string
}

export type DestinationData = Destination & {
  baseFlightPrice: number
  flightOptions: FlightOption[]
}

export type DateWindow = {
  outbound: Date
  inbound: Date
  nights: number
  daysOffNeeded: number
  estimatedFlightPrice: number
  currency: string
}

export type ScoredDateWindow = DateWindow & {
  score: number
}

export type TripOption = {
  destination: Destination
  windows: ScoredDateWindow[]
}

export type TripInput = {
  people: number
  priority: Priority
}

export type ParkingOption = {
  name: string
  type: "on-site" | "off-site"
  pricePerDay: number
  shuttleMinutes?: number
  currency: string
}
