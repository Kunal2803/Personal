"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import type { Priority } from "@travel-ai/types"

const PRIORITIES: { value: Priority; label: string; description: string; icon: string }[] = [
  {
    value: "money",
    label: "Save money",
    description: "Find the cheapest flights and hotels, whatever the dates.",
    icon: "💰",
  },
  {
    value: "days-off",
    label: "Fewer days off",
    description: "Maximise your trip by using bank holidays and weekends smartly.",
    icon: "📅",
  },
  {
    value: "balance",
    label: "Best balance",
    description: "A good mix — reasonable price without burning too many days off.",
    icon: "⚖️",
  },
]

export function PlanForm() {
  const router = useRouter()
  const [people, setPeople] = useState(2)
  const [priority, setPriority] = useState<Priority>("balance")

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    router.push(`/results?people=${people}&priority=${priority}`)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-10">

      {/* People */}
      <div className="flex flex-col gap-3">
        <label className="text-sm font-medium text-slate-700">
          How many people are travelling?
        </label>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setPeople((p) => Math.max(1, p - 1))}
            className="w-9 h-9 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors flex items-center justify-center text-lg font-medium"
          >
            −
          </button>
          <span className="w-6 text-center text-lg font-semibold text-slate-900">
            {people}
          </span>
          <button
            type="button"
            onClick={() => setPeople((p) => Math.min(10, p + 1))}
            className="w-9 h-9 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors flex items-center justify-center text-lg font-medium"
          >
            +
          </button>
          <span className="text-sm text-slate-400">
            {people === 1 ? "person" : "people"}
          </span>
        </div>
      </div>

      {/* Priority */}
      <div className="flex flex-col gap-3">
        <label className="text-sm font-medium text-slate-700">
          What matters most to you?
        </label>
        <div className="flex flex-col gap-2">
          {PRIORITIES.map((p) => (
            <button
              key={p.value}
              type="button"
              onClick={() => setPriority(p.value)}
              className={`flex items-start gap-4 rounded-lg border px-4 py-3.5 text-left transition-colors ${
                priority === p.value
                  ? "border-indigo-500 bg-indigo-50"
                  : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              <span className="text-xl mt-0.5">{p.icon}</span>
              <div className="flex flex-col gap-0.5">
                <span
                  className={`text-sm font-medium ${
                    priority === p.value ? "text-indigo-700" : "text-slate-800"
                  }`}
                >
                  {p.label}
                </span>
                <span className="text-xs text-slate-500 leading-relaxed">
                  {p.description}
                </span>
              </div>
              <div className="ml-auto mt-0.5">
                <div
                  className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                    priority === p.value
                      ? "border-indigo-500"
                      : "border-slate-300"
                  }`}
                >
                  {priority === p.value && (
                    <div className="w-2 h-2 rounded-full bg-indigo-500" />
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="w-full rounded-lg bg-indigo-600 px-4 py-3 text-sm font-medium text-white hover:bg-indigo-700 transition-colors"
      >
        Find my trips →
      </button>

      <p className="text-xs text-slate-400 text-center -mt-6">
        We search the next 4 months from Luxembourg automatically.
      </p>

    </form>
  )
}
