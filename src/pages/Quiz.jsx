import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import DayPlanTimeline from '../components/DayPlanTimeline'
import SmartImage from '../components/SmartImage'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../lib/format'
import { getProduct } from '../data/products'
import {
  buildDayPlan,
  chooseFeedCount,
  DEFAULT_ANSWERS,
  formatClock,
  formatDuration,
  MIN_REST_OPTIONS,
  QUIZ_OPTIONS,
  readDayPlan,
  saveDayPlan,
  timeToMinutes,
} from '../lib/dayPlan'
import {
  ArrowRightIcon,
  CheckIcon,
  ClockIcon,
  GameIcon,
  HomeIcon,
  PawIcon,
  ShieldIcon,
  SparklesIcon,
  XIcon,
} from '../components/Icons'

function inputClass(error) {
  return `w-full rounded-2xl border-2 px-4 py-3 text-sm font-semibold text-cocoa placeholder:text-cocoa/35 transition ${
    error
      ? 'border-orange-300 bg-orange-50/40 focus:border-orange-500'
      : 'border-teal-200 bg-white focus:border-teal-500'
  }`
}

function FieldError({ id, children }) {
  if (!children) return null
  return (
    <p id={id} className="mt-1.5 flex items-start gap-1 text-xs font-bold text-orange-700" role="alert">
      <XIcon className="mt-0.5 h-3.5 w-3.5 shrink-0" />
      {children}
    </p>
  )
}

function ChoiceGroup({ label, name, value, options, onChange, error }) {
  return (
    <fieldset>
      <legend className="text-xs font-extrabold uppercase tracking-[0.12em] text-teal-700">
        {label}
      </legend>
      <div className="mt-2 grid grid-cols-3 gap-2">
        {options.map((option) => {
          const selected = value === option.value
          return (
            <label
              key={option.value}
              className={`flex cursor-pointer flex-col rounded-2xl border-2 px-2.5 py-2.5 text-left transition has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-sun-300/70 ${
                selected
                  ? 'border-teal-600 bg-teal-50 shadow-sm'
                  : 'border-teal-100 bg-white hover:border-teal-300'
              }`}
            >
              <input
                type="radio"
                name={name}
                value={option.value}
                checked={selected}
                onChange={() => onChange(option.value)}
                className="sr-only"
                aria-invalid={Boolean(error)}
              />
              <span className="text-sm font-extrabold leading-tight text-teal-900">{option.label}</span>
              {option.hint && (
                <span className="mt-0.5 text-[0.68rem] font-semibold leading-tight text-cocoa/50">
                  {option.hint}
                </span>
              )}
            </label>
          )
        })}
      </div>
      <FieldError id={`${name}-error`}>{error}</FieldError>
    </fieldset>
  )
}

function SummaryStat({ icon: Icon, label, value }) {
  return (
    <div className="rounded-2xl bg-teal-50 px-3 py-3">
      <span className="flex items-center gap-1.5 text-[0.65rem] font-extrabold uppercase tracking-[0.1em] text-teal-600">
        <Icon className="h-3.5 w-3.5" />
        {label}
      </span>
      <p className="mt-1 font-display text-xl font-extrabold text-teal-950">{value}</p>
    </div>
  )
}

export default function Quiz() {
  const { addItem } = useCart()
  const [form, setForm] = useState(() => {
    const saved = readDayPlan()
    return saved?.answers
      ? { ...DEFAULT_ANSWERS, ...saved.answers, rest: Number(saved.answers.rest) || DEFAULT_ANSWERS.rest }
      : { ...DEFAULT_ANSWERS }
  })
  const [errors, setErrors] = useState({})
  const [result, setResult] = useState(null)
  const [added, setAdded] = useState(false)
  const resultRef = useRef(null)
  const timer = useRef(null)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  useEffect(() => {
    if (result && resultRef.current) {
      resultRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [result])

  const leaveMin = timeToMinutes(form.leave)
  const returnMin = timeToMinutes(form.return)
  const awayMinutes =
    leaveMin != null && returnMin != null && returnMin > leaveMin ? returnMin - leaveMin : null
  const suggestedFeeds = awayMinutes
    ? chooseFeedCount(awayMinutes, Number(form.rest))
    : 0

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  function handleSubmit(event) {
    event.preventDefault()
    const plan = buildDayPlan(form)

    if (plan.errors) {
      setErrors(plan.errors)
      return
    }

    setErrors({})
    setResult(plan)
    setAdded(false)
    saveDayPlan(plan)
  }

  function handleAddBundle() {
    if (!result || added) return
    result.bundle.items.forEach((item) => addItem(item.id, item.qty))
    setAdded(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setAdded(false), 2200)
  }

  function retake() {
    setResult(null)
    setAdded(false)
    setErrors({})
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (result) {
    return (
      <section ref={resultRef} className="container-x scroll-mt-24 py-10 sm:py-14">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <div className="card-soft p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="eyebrow">
                  <CheckIcon className="h-4 w-4" />
                  Plan ready
                </span>
                <span className="rounded-full bg-sun-100 px-3 py-1.5 text-xs font-extrabold uppercase tracking-[0.1em] text-sun-800">
                  {result.profile}
                </span>
              </div>

              <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight text-teal-950 sm:text-4xl">
                A day worth sniffing out for {result.dogName}.
              </h1>
              <p className="mt-3 leading-relaxed text-cocoa/70">
                {result.feeds} feeds across {result.durationLabel} away, with at least{' '}
                {result.minRest} minutes of quiet between each one. The plan moves through your
                home and keeps the challenges matched to {result.dogName}’s age and energy.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                <SummaryStat icon={PawIcon} label="Feeds" value={result.feeds} />
                <SummaryStat icon={ClockIcon} label="Min rest" value={`${result.minRest}m`} />
                <SummaryStat icon={HomeIcon} label="Away" value={result.durationLabel} />
                <SummaryStat icon={GameIcon} label="Stations" value={result.feeds} />
              </div>

              <div className="mt-6 rounded-3xl border border-teal-100 bg-teal-50/50 p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-xl font-extrabold text-teal-950">
                    {result.dogName}’s sample Day Plan
                  </h2>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-teal-700">
                    {formatClock(result.leaveMin)} – {formatClock(result.returnMin)}
                  </span>
                </div>
                <div className="mt-4">
                  <DayPlanTimeline blocks={result.blocks} />
                </div>
              </div>

              <p className="mt-4 rounded-2xl bg-cream px-4 py-3 text-xs font-semibold leading-relaxed text-cocoa/60">
                This is a sample enrichment plan, not veterinary or nutrition advice. Confirm
                portions and any special diet with your vet.
              </p>

              <div className="mt-5 rounded-3xl border border-teal-100 bg-white p-5">
                <h2 className="font-display text-xl font-extrabold text-teal-950">A Day Plan</h2>
                <p className="mt-2 text-sm font-semibold text-cocoa/70">
                  Dog: {result.dogName} · {result.feeds} feeds · {result.durationLabel} away ·{' '}
                  {result.minRest} min rest
                </p>
                <ol className="mt-4 list-decimal space-y-2">
                  {result.blocks.map((block) => (
                    <li key={block.id} className="text-sm leading-relaxed text-cocoa/75">
                      <span className="font-extrabold text-teal-900">{block.time}</span> ·{' '}
                      {block.title} — {block.place} · {block.game}
                    </li>
                  ))}
                </ol>
              </div>

              <button type="button" onClick={() => window.print()} className="btn-secondary mt-5 w-full">
                <PawIcon className="h-4 w-4" />
                Print my day plan
              </button>
            </div>
          </div>

          <aside className="space-y-4">
            <div className="card-soft p-5">
              <span className="eyebrow">
                <PawIcon className="h-4 w-4" />
                Your bundle
              </span>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-teal-950">
                {result.bundle.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-cocoa/70">{result.bundle.reason}</p>

              <ul className="mt-4 space-y-2.5">
                {result.bundle.items.map((item) => {
                  const product = getProduct(item.id)
                  if (!product) return null
                  return (
                    <li key={item.id} className="flex items-center gap-3 rounded-2xl bg-teal-50 p-2.5">
                      <SmartImage
                        src={product.image}
                        alt={product.name}
                        label={product.name}
                        className="h-14 w-14 shrink-0 rounded-xl"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-display text-sm font-extrabold text-teal-900">
                          {product.name}
                        </p>
                        <p className="text-xs font-semibold text-cocoa/55">Qty {item.qty}</p>
                      </div>
                      <span className="shrink-0 text-sm font-extrabold text-teal-900">
                        {formatPrice(product.price * item.qty)}
                      </span>
                    </li>
                  )
                })}
              </ul>

              <div className="mt-4 flex items-center justify-between border-t border-teal-100 pt-4">
                <span className="text-sm font-bold text-cocoa/60">Bundle total</span>
                <span className="font-display text-2xl font-extrabold text-teal-950">
                  {formatPrice(result.bundle.total)}
                </span>
              </div>

              <button
                type="button"
                onClick={handleAddBundle}
                className={`mt-4 w-full ${added ? 'btn-sun' : 'btn-primary'}`}
              >
                {added ? (
                  <>
                    <CheckIcon className="h-4 w-4" />
                    Added to cart
                  </>
                ) : (
                  <>
                    <PawIcon className="h-4 w-4" />
                    Add bundle to cart
                  </>
                )}
              </button>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <Link to="/cart" className="btn-secondary px-3 py-2 text-sm">
                  View cart
                </Link>
                <button type="button" onClick={retake} className="btn-ghost">
                  Retake
                </button>
              </div>
            </div>

            <div className="rounded-3xl border border-teal-200 bg-teal-50 p-5">
              <span className="eyebrow">
                <SparklesIcon className="h-4 w-4" />
                Saved for the Demo Lab
              </span>
              <p className="mt-3 text-sm leading-relaxed text-cocoa/70">
                This plan is saved in your browser. Open the Demo Lab to move through the day,
                see a gentle sample alert and try a mock video call.
              </p>
              <Link to="/demo-lab" className="btn-primary mt-4 w-full">
                Open Demo Lab
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>

            <p className="rounded-2xl bg-white px-4 py-3 text-xs font-semibold leading-relaxed text-cocoa/55 shadow-card">
              Concept store: nothing is charged. The hardware is a concept and the Demo Lab is a
              simulation.
            </p>
          </aside>
        </div>
      </section>
    )
  }

  return (
    <>
      <section className="relative overflow-hidden border-b border-teal-100 bg-teal-50/60">
        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-sun-200/60 blur-3xl" />
        <div className="container-x relative py-12 sm:py-16">
          <span className="eyebrow">
            <SparklesIcon className="h-4 w-4" />
            Plan My Dog’s Day
          </span>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold leading-tight text-teal-950 sm:text-5xl">
            Tell us about your dog. We’ll sketch the day.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-cocoa/70">
            A few friendly questions turn into a sample Day Plan: 3 to 5 feeds, protected rest and
            a bundle that fits your home.
          </p>
          <div className="mt-6 flex flex-wrap gap-2 text-xs font-bold text-teal-800">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5">
              <ClockIcon className="h-3.5 w-3.5" /> 2 minutes
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5">
              <PawIcon className="h-3.5 w-3.5" /> Made for your dog
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5">
              <ShieldIcon className="h-3.5 w-3.5" /> No sign-up
            </span>
          </div>
        </div>
      </section>

      <section className="container-x py-10 sm:py-12">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            {Object.keys(errors).length > 0 && (
              <div
                className="rounded-2xl border border-orange-200 bg-orange-50 px-4 py-3 text-sm font-bold text-orange-800"
                role="alert"
              >
                A couple of answers need a look. Check the notes below each question.
              </div>
            )}

            <div className="card-soft p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-teal-100 text-teal-700">
                  <PawIcon className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-display text-xl font-extrabold text-teal-950">
                    About your dog
                  </h2>
                  <p className="mt-1 text-sm text-cocoa/60">
                    These details shape the games, the route and the pace.
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-5">
                <div>
                  <label
                    htmlFor="dog-name"
                    className="mb-1.5 block text-xs font-extrabold uppercase tracking-[0.12em] text-teal-700"
                  >
                    Dog’s name
                  </label>
                  <input
                    id="dog-name"
                    type="text"
                    value={form.dogName}
                    onChange={(event) => update('dogName', event.target.value)}
                    maxLength={24}
                    placeholder="e.g. Bruno"
                    autoComplete="off"
                    className={inputClass(errors.dogName)}
                    aria-invalid={Boolean(errors.dogName)}
                    aria-describedby={errors.dogName ? 'dogName-error' : undefined}
                  />
                  <FieldError id="dogName-error">{errors.dogName}</FieldError>
                </div>

                <ChoiceGroup
                  label="Size"
                  name="size"
                  value={form.size}
                  options={QUIZ_OPTIONS.size}
                  onChange={(value) => update('size', value)}
                  error={errors.size}
                />

                <div className="grid gap-5 sm:grid-cols-2">
                  <ChoiceGroup
                    label="Age"
                    name="age"
                    value={form.age}
                    options={QUIZ_OPTIONS.age}
                    onChange={(value) => update('age', value)}
                    error={errors.age}
                  />
                  <ChoiceGroup
                    label="Energy"
                    name="energy"
                    value={form.energy}
                    options={QUIZ_OPTIONS.energy}
                    onChange={(value) => update('energy', value)}
                    error={errors.energy}
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <ChoiceGroup
                    label="Chew style"
                    name="chew"
                    value={form.chew}
                    options={QUIZ_OPTIONS.chew}
                    onChange={(value) => update('chew', value)}
                    error={errors.chew}
                  />
                  <ChoiceGroup
                    label="Home size"
                    name="home"
                    value={form.home}
                    options={QUIZ_OPTIONS.home}
                    onChange={(value) => update('home', value)}
                    error={errors.home}
                  />
                </div>

                <ChoiceGroup
                  label="Owners"
                  name="owners"
                  value={form.owners}
                  options={QUIZ_OPTIONS.owners}
                  onChange={(value) => update('owners', value)}
                  error={errors.owners}
                />
              </div>
            </div>

            <div className="card-soft p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-sun-200 text-teal-950">
                  <ClockIcon className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-display text-xl font-extrabold text-teal-950">
                    Your working day
                  </h2>
                  <p className="mt-1 text-sm text-cocoa/60">
                    We use this only to space the feeds and protect the rest.
                  </p>
                </div>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="leave-time"
                    className="mb-1.5 block text-xs font-extrabold uppercase tracking-[0.12em] text-teal-700"
                  >
                    You leave
                  </label>
                  <input
                    id="leave-time"
                    type="time"
                    value={form.leave}
                    onChange={(event) => update('leave', event.target.value)}
                    className={inputClass(errors.leave)}
                    aria-invalid={Boolean(errors.leave)}
                    aria-describedby={errors.leave ? 'leave-error' : undefined}
                  />
                  <FieldError id="leave-error">{errors.leave}</FieldError>
                </div>
                <div>
                  <label
                    htmlFor="return-time"
                    className="mb-1.5 block text-xs font-extrabold uppercase tracking-[0.12em] text-teal-700"
                  >
                    You return
                  </label>
                  <input
                    id="return-time"
                    type="time"
                    value={form.return}
                    onChange={(event) => update('return', event.target.value)}
                    className={inputClass(errors.return)}
                    aria-invalid={Boolean(errors.return)}
                    aria-describedby={errors.return ? 'return-error' : undefined}
                  />
                  <FieldError id="return-error">{errors.return}</FieldError>
                </div>
              </div>

              {awayMinutes && (
                <p className="mt-3 rounded-2xl bg-teal-50 px-4 py-2.5 text-xs font-bold text-teal-700">
                  {formatDuration(awayMinutes)} away ·{' '}
                  {suggestedFeeds
                    ? `${suggestedFeeds} feeds suggested`
                    : 'Add a little more time or shorten the rest'}
                </p>
              )}

              <fieldset className="mt-5">
                <legend className="text-xs font-extrabold uppercase tracking-[0.12em] text-teal-700">
                  Minimum rest between feeds
                </legend>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {MIN_REST_OPTIONS.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => update('rest', option)}
                      aria-pressed={Number(form.rest) === option}
                      className={`rounded-2xl border-2 px-3 py-2.5 text-sm font-extrabold transition ${
                        Number(form.rest) === option
                          ? 'border-teal-600 bg-teal-50 text-teal-900 shadow-sm'
                          : 'border-teal-100 bg-white text-cocoa/65 hover:border-teal-300'
                      }`}
                    >
                      {option} min
                    </button>
                  ))}
                </div>
                <FieldError id="rest-error">{errors.rest}</FieldError>
              </fieldset>

              <button type="submit" className="btn-primary mt-5 w-full sm:w-auto">
                <SparklesIcon className="h-4 w-4" />
                Build my dog’s day
              </button>
            </div>
          </form>

          <aside className="space-y-4">
            <div className="card-soft p-5 sm:p-6">
              <span className="eyebrow">
                <SparklesIcon className="h-4 w-4" />
                What you’ll get
              </span>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-teal-950">
                A full day, not just one toy session.
              </h2>
              <ul className="mt-4 space-y-3">
                {[
                  'A sample Day Plan with feeds, rooms, games and rest.',
                  'Games matched to your dog’s age, energy and chew style.',
                  'A bundle recommendation you can add straight to the cart.',
                  'The plan is saved for the Demo Lab.',
                ].map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-cocoa/75">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-lg bg-teal-100 text-teal-700">
                      <CheckIcon className="h-3 w-3" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-teal-950 p-5 text-white sm:p-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-extrabold uppercase tracking-[0.12em] text-sun-200">
                <ClockIcon className="h-4 w-4" />
                Rest is the point
              </span>
              <p className="mt-4 font-display text-xl font-extrabold leading-snug">
                A dog sleeps 12–14 hours a day. The plan is short, rewarding bursts with quiet in
                between.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-white/65">
                Woof Dost is a helper, not a vet. It shares neutral behaviour observations and
                never diagnoses illness.
              </p>
            </div>

            <p className="rounded-2xl bg-white px-4 py-3 text-xs font-semibold leading-relaxed text-cocoa/55 shadow-card">
              This is a concept store. Recommendations are a demonstration, not veterinary
              advice. Nothing is charged.
            </p>
          </aside>
        </div>
      </section>
    </>
  )
}
