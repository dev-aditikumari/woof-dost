import { Link } from 'react-router-dom'
import { ArrowRightIcon, CheckIcon, PawIcon, SparklesIcon } from './Icons'

export default function PlaceholderPage({
  eyebrow,
  title,
  description,
  icon: Icon = PawIcon,
  bullets = [],
  primary,
  secondary,
  note,
  simulation = false,
}) {
  return (
    <section className="container-x py-12 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <div className="relative overflow-hidden rounded-4xl border border-teal-100 bg-white p-8 text-center shadow-soft sm:p-12">
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-sun-200/50 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-teal-200/50 blur-2xl" />

          <div className="relative">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-teal-100 text-teal-700">
              <Icon className="h-8 w-8" />
            </span>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              <span className="eyebrow">
                <SparklesIcon className="h-4 w-4" />
                {eyebrow}
              </span>
              {simulation && (
                <span className="rounded-full bg-sun-200 px-3 py-1.5 text-xs font-extrabold uppercase tracking-[0.12em] text-teal-950">
                  Simulated demo
                </span>
              )}
            </div>

            <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight text-teal-950 sm:text-4xl">
              {title}
            </h1>
            <p className="mx-auto mt-3 max-w-xl leading-relaxed text-cocoa/70">{description}</p>

            {bullets.length > 0 && (
              <ul className="mx-auto mt-6 grid max-w-lg gap-2 text-left sm:grid-cols-2">
                {bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2 rounded-2xl bg-teal-50 px-3 py-2 text-sm font-semibold text-cocoa/75"
                  >
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                    {bullet}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {primary && (
                <Link to={primary.to} className="btn-primary">
                  {primary.label}
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              )}
              {secondary && (
                <Link to={secondary.to} className="btn-secondary">
                  {secondary.label}
                </Link>
              )}
            </div>

            {note && (
              <p className="mx-auto mt-6 max-w-xl rounded-2xl bg-cream px-4 py-3 text-xs font-semibold leading-relaxed text-cocoa/60">
                {note}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
