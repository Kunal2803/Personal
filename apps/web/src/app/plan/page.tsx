import { PlanForm } from "./_components/PlanForm"

export default function PlanPage() {
  return (
    <div className="mx-auto max-w-lg px-6 py-16">

      <div className="flex flex-col gap-1 mb-10">
        <p className="text-xs font-medium text-indigo-600 uppercase tracking-widest">
          From Luxembourg
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          Plan your trip
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Two questions and we find the best European trips for you.
        </p>
      </div>

      <PlanForm />

    </div>
  )
}
