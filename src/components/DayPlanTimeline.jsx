import { formatDuration } from '../lib/dayPlan'

function blockState(block, currentMin) {
  if (currentMin == null) return 'idle'
  if (currentMin >= block.startMin && currentMin < block.endMin) return 'active'
  if (currentMin >= block.endMin) return 'past'
  return 'future'
}

export default function DayPlanTimeline({ blocks, currentMin = null }) {
  return (
    <ol className="space-y-2.5">
      {blocks.map((block, index) => {
        const state = blockState(block, currentMin)
        const isActive = state === 'active'
        const isPast = state === 'past'

        return (
          <li key={block.id || `${block.title}-${index}`} className="flex gap-3 sm:gap-4">
            <div className="flex flex-col items-center pt-1">
              <span
                className={`h-3.5 w-3.5 shrink-0 rounded-full border-2 transition ${
                  block.rest
                    ? isActive
                      ? 'border-sun-500 bg-sun-300 ring-4 ring-sun-200'
                      : 'border-teal-300 bg-white'
                    : isActive
                      ? 'border-sun-500 bg-sun-400 ring-4 ring-sun-200'
                      : isPast
                        ? 'border-teal-400 bg-teal-200'
                        : 'border-sun-500 bg-sun-300'
                }`}
              />
              {index < blocks.length - 1 && (
                <span className={`mt-1 w-0.5 flex-1 ${isPast ? 'bg-teal-200' : 'bg-teal-100'}`} />
              )}
            </div>

            <div
              className={`mb-1 flex-1 rounded-2xl border px-4 py-3 transition ${
                isActive
                  ? 'border-sun-400 bg-sun-50 shadow-card'
                  : block.rest
                    ? 'border-teal-100 bg-white/60'
                    : 'border-sun-200 bg-white'
              } ${isPast ? 'opacity-60' : ''}`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`font-display text-sm font-extrabold ${
                      isActive ? 'text-teal-950' : 'text-teal-900'
                    }`}
                  >
                    {block.title}
                  </span>
                  {isActive && (
                    <span className="rounded-full bg-sun-300 px-2 py-0.5 text-[0.6rem] font-extrabold uppercase tracking-[0.1em] text-teal-950">
                      Now
                    </span>
                  )}
                </div>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                    block.rest ? 'bg-teal-50 text-teal-700' : 'bg-sun-100 text-sun-800'
                  }`}
                >
                  {block.range}
                </span>
              </div>
              <p className="mt-1 text-xs font-semibold text-cocoa/60">
                {block.place} · {block.game}
              </p>
              {!block.rest && (
                <p className="mt-1 text-[0.7rem] font-bold uppercase tracking-[0.1em] text-teal-500">
                  {block.cue}
                </p>
              )}
              {block.rest && Number.isFinite(block.minutes) && (
                <p className="mt-1 text-[0.7rem] font-bold uppercase tracking-[0.1em] text-teal-500">
                  {formatDuration(block.minutes)} quiet
                </p>
              )}
            </div>
          </li>
        )
      })}
    </ol>
  )
}
