import { useState } from 'react'

const API_BASE =
  import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '') || 'http://localhost:3000'

function SkeletonGrid() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-3">
      {Array.from({ length: 10 }).map((_, i) => (
        <div
          key={i}
          className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-xl backdrop-blur"
        >
          <div className="aspect-video animate-pulse bg-gradient-to-br from-zinc-700/80 to-zinc-900/80" />
          <div className="space-y-3 p-5">
            <div className="h-5 w-2/3 animate-pulse rounded bg-zinc-600/80" />
            <div className="h-3 w-full animate-pulse rounded bg-zinc-700/60" />
            <div className="h-3 w-5/6 animate-pulse rounded bg-zinc-700/60" />
          </div>
        </div>
      ))}
    </div>
  )
}

export default function App() {
  const [requirements, setRequirements] = useState('')
  const [budget, setBudget] = useState('')
  const [fuel, setFuel] = useState('')
  const [bodyType, setBodyType] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [suggestions, setSuggestions] = useState(null)

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    setSuggestions(null)

    const trimmed = requirements.trim()
    if (trimmed.length < 10) {
      setError('Please write at least 10 characters about what you need.')
      return
    }

    setLoading(true)
    try {
      const constraints = {}
      if (budget.trim()) constraints.budgetHint = budget.trim()
      if (fuel) constraints.fuelPreference = fuel
      if (bodyType) constraints.bodyTypePreference = bodyType

      const res = await fetch(`${API_BASE}/api/recommendations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ requirements: trimmed, constraints }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        throw new Error(data.error || `Request failed (${res.status})`)
      }
      setSuggestions(data.suggestions || [])
    } catch (err) {
      setError(err.message || 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative min-h-svh overflow-x-hidden bg-zinc-950 text-zinc-100">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(120,119,198,0.35),transparent)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(59,130,246,0.12),transparent_50%)]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6 lg:px-8">
        <header className="mb-12 text-center sm:mb-16">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-violet-300/90">
            Car research, simplified
          </p>
          <h1
            className="mx-auto max-w-3xl text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl"
            style={{ fontFamily: "'Fraunces', Georgia, serif" }}
          >
            From “I don’t know what to buy” to a confident shortlist
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-base leading-relaxed text-zinc-400 sm:text-lg">
            Describe your lifestyle, budget, and must-haves. We return{' '}
            <span className="font-medium text-zinc-200">ten curated picks</span>{' '}
            with photos — so you can compare with clarity, not chaos.
          </p>
        </header>

        <form
          onSubmit={handleSubmit}
          className="mx-auto mb-14 max-w-3xl rounded-2xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-8"
        >
          <label htmlFor="req" className="mb-2 block text-left text-sm font-medium text-zinc-300">
            What are you looking for?
          </label>
          <textarea
            id="req"
            rows={5}
            value={requirements}
            onChange={(e) => setRequirements(e.target.value)}
            placeholder="Example: Family of four in Bangalore, mostly city driving, occasional highway trips. Budget around ₹15 lakh. Want good safety and boot space. Prefer petrol or hybrid."
            className="mb-5 w-full resize-y rounded-xl border border-white/10 bg-zinc-900/60 px-4 py-3 text-[15px] leading-relaxed text-zinc-100 placeholder:text-zinc-500 focus:border-violet-500/60 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
          />

          <div className="mb-6 grid gap-4 sm:grid-cols-3">
            <div className="text-left">
              <label
                htmlFor="budget"
                className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-zinc-500"
              >
                Budget hint
              </label>
              <input
                id="budget"
                type="text"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                placeholder="e.g. ₹12–18 lakh"
                className="w-full rounded-lg border border-white/10 bg-zinc-900/50 px-3 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-violet-500/50 focus:outline-none focus:ring-2 focus:ring-violet-500/25"
              />
            </div>
            <div className="text-left">
              <label
                htmlFor="fuel"
                className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-zinc-500"
              >
                Fuel
              </label>
              <select
                id="fuel"
                value={fuel}
                onChange={(e) => setFuel(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-zinc-900/50 px-3 py-2.5 text-sm text-zinc-100 focus:border-violet-500/50 focus:outline-none focus:ring-2 focus:ring-violet-500/25"
              >
                <option value="">Any</option>
                <option value="Petrol">Petrol</option>
                <option value="Diesel">Diesel</option>
                <option value="CNG">CNG</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Electric">Electric</option>
              </select>
            </div>
            <div className="text-left">
              <label
                htmlFor="body"
                className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-zinc-500"
              >
                Body style
              </label>
              <select
                id="body"
                value={bodyType}
                onChange={(e) => setBodyType(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-zinc-900/50 px-3 py-2.5 text-sm text-zinc-100 focus:border-violet-500/50 focus:outline-none focus:ring-2 focus:ring-violet-500/25"
              >
                <option value="">Any</option>
                <option value="SUV">SUV</option>
                <option value="Sedan">Sedan</option>
                <option value="Hatchback">Hatchback</option>
                <option value="MPV">MPV</option>
              </select>
            </div>
          </div>

          {error && (
            <div
              className="mb-4 rounded-lg border border-red-500/30 bg-red-950/40 px-4 py-3 text-left text-sm text-red-200"
              role="alert"
            >
              {error}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-left text-xs text-zinc-500">
              Estimates are AI-generated; always verify prices and variants at the dealer.
            </p>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex min-w-[200px] items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-900/40 transition hover:from-violet-500 hover:to-indigo-500 focus:outline-none focus:ring-2 focus:ring-violet-400 focus:ring-offset-2 focus:ring-offset-zinc-950 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Building your shortlist…' : 'Get my top 10'}
            </button>
          </div>
        </form>

        {loading && (
          <section aria-busy="true" aria-label="Loading suggestions">
            <h2
              className="mb-6 text-center text-2xl font-semibold text-white sm:text-3xl"
              style={{ fontFamily: "'Fraunces', Georgia, serif" }}
            >
              Finding your matches…
            </h2>
            <SkeletonGrid />
          </section>
        )}

        {!loading && suggestions && suggestions.length > 0 && (
          <section aria-label="Car suggestions">
            <h2
              className="mb-2 text-center text-2xl font-semibold text-white sm:text-3xl"
              style={{ fontFamily: "'Fraunces', Georgia, serif" }}
            >
              Your top 10 shortlist
            </h2>
            <p className="mb-8 text-center text-zinc-400">
              Tap each card for details. Photos from Unsplash (see credit on each image).
            </p>
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-3">
              {suggestions.map((car, idx) => (
                <article
                  key={`${car.make}-${car.model}-${idx}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/40 shadow-xl backdrop-blur transition hover:border-violet-500/30 hover:shadow-violet-900/20"
                >
                  <div className="relative aspect-video overflow-hidden bg-zinc-800">
                    <img
                      src={car.image?.url}
                      alt={`${car.make} ${car.model}`}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                    <div className="absolute left-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                      #{car.rank ?? idx + 1}
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-lg font-semibold text-white">
                      {car.make} {car.model}
                      {car.variant ? (
                        <span className="font-normal text-zinc-400"> · {car.variant}</span>
                      ) : null}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-violet-300/90">
                      {car.estimatedPriceInr}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <span className="rounded-md bg-white/5 px-2 py-0.5 text-xs text-zinc-300 ring-1 ring-white/10">
                        {car.bodyType}
                      </span>
                      <span className="rounded-md bg-white/5 px-2 py-0.5 text-xs text-zinc-300 ring-1 ring-white/10">
                        {car.fuelType}
                      </span>
                    </div>
                    {car.highlights?.length > 0 && (
                      <ul className="mt-4 space-y-1.5 text-left text-sm text-zinc-400">
                        {car.highlights.slice(0, 4).map((h) => (
                          <li key={h} className="flex gap-2">
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-violet-400" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    <p className="mt-4 flex-1 text-left text-sm leading-relaxed text-zinc-300">
                      {car.whyItFits}
                    </p>
                    <p className="mt-4 border-t border-white/5 pt-3 text-left text-[11px] leading-snug text-zinc-500">
                      Photo by{' '}
                      <a
                        href={car.image?.photographerLink || 'https://unsplash.com'}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="text-violet-400/90 underline-offset-2 hover:underline"
                      >
                        {car.image?.photographerName || 'Photographer'}
                      </a>{' '}
                      on{' '}
                      <a
                        href={car.image?.unsplashLink || 'https://unsplash.com'}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="text-violet-400/90 underline-offset-2 hover:underline"
                      >
                        Unsplash
                      </a>
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {!loading && suggestions && suggestions.length === 0 && (
          <p className="text-center text-zinc-400">No suggestions returned. Try again with more detail.</p>
        )}
      </div>
    </div>
  )
}
