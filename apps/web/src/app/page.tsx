import Link from "next/link"

export default function HomePage() {
  return (
    <div className="flex flex-col">

      {/* Hero */}
      <section className="mx-auto max-w-5xl px-6 py-28 flex flex-col items-center text-center gap-6">
        <span className="inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-600">
          From Luxembourg · Europe · Free
        </span>

        <h1 className="text-5xl font-semibold tracking-tight text-slate-900 leading-tight max-w-2xl">
          Where should you go next?
        </h1>

        <p className="text-lg text-slate-500 max-w-lg leading-relaxed">
          Tell us what matters — saving money or taking fewer days off — and we
          find the best European trips from Luxembourg across the next 4 months.
        </p>

        <Link
          href="/plan"
          className="mt-2 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700 transition-colors"
        >
          Plan my trip
          <span aria-hidden>→</span>
        </Link>

        <p className="text-xs text-slate-400">
          No account needed. Takes 30 seconds.
        </p>
      </section>

      {/* Divider */}
      <div className="border-t border-slate-100 mx-6" />

      {/* How it works */}
      <section className="mx-auto max-w-5xl px-6 py-20 w-full">
        <p className="text-xs font-medium uppercase tracking-widest text-slate-400 mb-10 text-center">
          How it works
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
          <Step
            number="01"
            title="Tell us what matters"
            description="Pick whether you want to save money or take as few days off as possible. We handle the rest."
          />
          <Step
            number="02"
            title="We find the best windows"
            description="We scan the next 4 months and find optimal travel dates — including bank holiday tricks."
          />
          <Step
            number="03"
            title="See your full journey"
            description="From your door to the hotel — airport transport, flights, and hotel estimates all in one place."
          />
        </div>
      </section>

    </div>
  )
}

function Step({
  number,
  title,
  description,
}: {
  number: string
  title: string
  description: string
}) {
  return (
    <div className="flex flex-col gap-3">
      <span className="text-xs font-mono text-indigo-400">{number}</span>
      <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
      <p className="text-sm text-slate-500 leading-relaxed">{description}</p>
    </div>
  )
}
