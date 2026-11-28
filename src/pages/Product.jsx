import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import SmartImage from '../components/SmartImage'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../lib/format'
import {
  ArrowRightIcon,
  BellIcon,
  BoxIcon,
  CameraIcon,
  CheckIcon,
  ClockIcon,
  GameIcon,
  HomeIcon,
  LightIcon,
  MinusIcon,
  PawIcon,
  PlusIcon,
  ScentIcon,
  ShieldIcon,
  SoundIcon,
  SparklesIcon,
  XIcon,
} from '../components/Icons'
import {
  dayPlan,
  faqs,
  gallery,
  games,
  getProduct,
  inTheBox,
  safetyDonts,
  safetyDos,
  specs,
} from '../data/products'

const anchors = [
  { href: '#how', label: 'How it works' },
  { href: '#games', label: 'Game library' },
  { href: '#safety', label: 'Safety' },
  { href: '#specs', label: 'Specs' },
  { href: '#box', label: "What’s in the box" },
  { href: '#faq', label: 'FAQ' },
]

const steps = [
  {
    icon: ClockIcon,
    title: 'You set the day plan',
    text: 'Choose 3 to 5 feeds and a rest of 20, 30 or 45 minutes between them. The plan shifts a little each day so it never feels predictable.',
  },
  {
    icon: BellIcon,
    title: 'One station wakes up',
    text: 'Its chime plays, its ring glows blue or yellow, and a faint scent of food drifts out. Every other station stays locked and quiet.',
  },
  {
    icon: GameIcon,
    title: 'Your dog solves and eats',
    text: 'A puzzle module holds the portion. The weight sensor confirms the meal and quietly notes how long the challenge took.',
  },
  {
    icon: ShieldIcon,
    title: 'Rest is protected',
    text: 'Everything locks again. If food is left uneaten after 30 minutes, the app logs it and can send you a gentle behaviour alert.',
  },
]

const plannedComponents = [
  {
    component: 'Wi-Fi / Bluetooth microcontroller',
    does: 'Central hub controller that coordinates cues, stations and the saved day plan.',
    estimate: '₹3,000 (estimate)',
  },
  {
    component: 'Small servo lid lock',
    does: 'Opens the feeding station on schedule.',
    estimate: '₹1,500 (estimate)',
  },
  {
    component: 'Weight sensor',
    does: 'Confirms the dog ate during the station session.',
    estimate: '₹2,000 (estimate)',
  },
  {
    component: 'LED ring',
    does: 'Shows the blue or yellow cue for the live station.',
    estimate: '₹1,200 (estimate)',
  },
  {
    component: 'Small speaker',
    does: 'Plays the station-specific cue sound.',
    estimate: '₹1,500 (estimate)',
  },
  {
    component: 'Rechargeable battery',
    does: 'Powers the station between charges.',
    estimate: '₹2,000 (estimate)',
  },
  {
    component: 'Food-grade chew-resistant casing',
    does: 'Protects the station and meal during use.',
    estimate: '₹2,500 (estimate)',
  },
]

function difficultyTone(difficulty) {
  if (difficulty.startsWith('Hard')) return 'bg-orange-100 text-orange-800'
  if (difficulty.startsWith('Medium')) return 'bg-sun-100 text-sun-800'
  return 'bg-teal-100 text-teal-800'
}

export default function Product() {
  const product = getProduct('full')
  const { addItem } = useCart()
  const [active, setActive] = useState(0)
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const timer = useRef(null)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  if (!product) return null

  function handleAdd() {
    addItem(product.id, qty)
    setAdded(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setAdded(false), 1800)
  }

  return (
    <>
      <section className="container-x pt-8">
        <nav className="text-xs font-bold uppercase tracking-[0.14em] text-teal-600" aria-label="Breadcrumb">
          <Link to="/" className="transition hover:text-teal-800">
            Home
          </Link>
          <span className="mx-2 text-teal-300">/</span>
          <Link to="/shop" className="transition hover:text-teal-800">
            Shop
          </Link>
          <span className="mx-2 text-teal-300">/</span>
          <span className="text-teal-800">{product.name}</span>
        </nav>
      </section>

      <section className="container-x grid gap-10 py-8 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        <div>
          <div className="relative">
            <div className="absolute -inset-3 -z-10 rotate-1 rounded-[3rem] bg-teal-100" />
            <SmartImage
              key={active}
              src={gallery[active].src}
              alt={gallery[active].alt}
              label={gallery[active].alt}
              eager
              className="aspect-square w-full rounded-[2.5rem] border-8 border-white shadow-soft"
            />
            <span className="absolute left-5 top-5 rounded-full bg-sun-300 px-3 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-teal-950 shadow-sm">
              {product.badge}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-6 gap-2.5">
            {gallery.map((image, index) => (
              <button
                key={image.src}
                type="button"
                onClick={() => setActive(index)}
                aria-label={`Show image ${index + 1}: ${image.alt}`}
                aria-pressed={active === index}
                className={`overflow-hidden rounded-2xl border-2 bg-white transition ${
                  active === index
                    ? 'border-teal-600 ring-2 ring-sun-300/70'
                    : 'border-teal-100 hover:border-teal-300'
                }`}
              >
                <SmartImage
                  src={image.src}
                  alt={image.alt}
                  label="Woof Dost"
                  className="aspect-square w-full"
                />
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="eyebrow">
              <SparklesIcon className="h-4 w-4" />
              Most loved bundle
            </span>
            <span className="rounded-full bg-sun-100 px-3 py-1.5 text-xs font-extrabold uppercase tracking-[0.1em] text-sun-800">
              Concept product
            </span>
          </div>

          <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight text-teal-950 sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-2 font-display text-lg font-bold text-teal-700">{product.tagline}</p>
          <p className="mt-4 leading-relaxed text-cocoa/75">{product.description}</p>

          <div className="mt-6 flex flex-wrap items-end gap-3">
            <span className="font-display text-3xl font-extrabold text-teal-950">
              {formatPrice(product.price)}
            </span>
            <span className="pb-1 text-sm font-bold text-cocoa/50">Concept price · INR</span>
          </div>

          <ul className="mt-5 flex flex-wrap gap-2">
            {product.highlights.map((highlight) => (
              <li
                key={highlight}
                className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1.5 text-xs font-bold text-teal-700"
              >
                <CheckIcon className="h-3.5 w-3.5" />
                {highlight}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="inline-flex items-center justify-between gap-1 rounded-full border-2 border-teal-200 bg-white p-1 sm:w-36">
              <button
                type="button"
                onClick={() => setQty((value) => Math.max(1, value - 1))}
                className="grid h-9 w-9 place-items-center rounded-full text-teal-700 transition hover:bg-teal-50 disabled:opacity-40"
                aria-label="Decrease quantity"
                disabled={qty <= 1}
              >
                <MinusIcon className="h-4 w-4" />
              </button>
              <span className="min-w-8 text-center font-display text-lg font-extrabold text-teal-950">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((value) => Math.min(99, value + 1))}
                className="grid h-9 w-9 place-items-center rounded-full text-teal-700 transition hover:bg-teal-50"
                aria-label="Increase quantity"
              >
                <PlusIcon className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className={`flex-1 ${added ? 'btn-sun' : 'btn-primary'}`}
            >
              {added ? (
                <>
                  <CheckIcon className="h-4 w-4" />
                  Added to cart
                </>
              ) : (
                <>
                  <PawIcon className="h-4 w-4" />
                  Add {qty > 1 ? `${qty} ` : ''}to cart · {formatPrice(product.price * qty)}
                </>
              )}
            </button>
          </div>

          <p className="mt-3 text-xs font-semibold text-cocoa/55">
            This is a concept store — nothing is charged. Add it to the cart to try the shopping
            experience.
          </p>

          <ul className="mt-7 space-y-2.5 border-t border-teal-100 pt-6">
            {[
              { icon: HomeIcon, text: 'Works with 3 to 5 PawStations around the home' },
              { icon: SoundIcon, text: 'Wi-Fi and Bluetooth Low Energy, USB-C rechargeable' },
              { icon: ShieldIcon, text: 'Voice is optional, off by default and safety-checked' },
            ].map((item) => (
              <li key={item.text} className="flex items-start gap-2.5 text-sm font-semibold text-cocoa/75">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-teal-100 text-teal-700">
                  <item.icon className="h-3.5 w-3.5" />
                </span>
                {item.text}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-2 text-xs font-bold text-teal-700">
            <Link to="/quiz" className="rounded-full bg-teal-50 px-3 py-1.5 transition hover:bg-teal-100">
              Is this the right bundle? Take the quiz
            </Link>
            <Link to="/shop" className="rounded-full bg-teal-50 px-3 py-1.5 transition hover:bg-teal-100">
              Compare all products
            </Link>
          </div>
        </div>
      </section>

      <div className="container-x">
        <nav
          className="flex gap-2 overflow-x-auto rounded-2xl border border-teal-100 bg-white p-2 shadow-card"
          aria-label="Product sections"
        >
          {anchors.map((anchor) => (
            <a
              key={anchor.href}
              href={anchor.href}
              className="whitespace-nowrap rounded-xl px-3.5 py-2 text-sm font-bold text-teal-700 transition hover:bg-teal-50"
            >
              {anchor.label}
            </a>
          ))}
        </nav>
      </div>

      <section id="how" className="container-x scroll-mt-24 py-14 sm:py-16">
        <div className="max-w-2xl">
          <span className="eyebrow">
            <ClockIcon className="h-4 w-4" />
            How it works
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold text-teal-950 sm:text-4xl">
            Four small steps, all day long
          </h2>
          <p className="mt-3 text-cocoa/70">
            Woof Dost plans the whole day, not one toy session. The goal is not constant activity
            — it is short, rewarding bursts with rest protected in between.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={step.title} className="card-soft p-5">
              <div className="flex items-center justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-teal-100 text-teal-700">
                  <step.icon className="h-6 w-6" />
                </span>
                <span className="font-display text-3xl font-extrabold text-teal-100">
                  0{index + 1}
                </span>
              </div>
              <h3 className="mt-4 font-display text-lg font-extrabold text-teal-900">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-cocoa/70">{step.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-4xl border border-teal-100 bg-teal-50/50 p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <h3 className="font-display text-xl font-extrabold text-teal-950">
              A sample day, 9:00 to 6:30
            </h3>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-600">
              Five feeds · four rests
            </p>
          </div>
          <ol className="mt-6 space-y-3">
            {dayPlan.map((block, index) => (
              <li key={`${block.time}-${block.title}`} className="flex gap-3 sm:gap-4">
                <div className="flex flex-col items-center">
                  <span
                    className={`mt-1 h-3.5 w-3.5 shrink-0 rounded-full border-2 ${
                      block.rest
                        ? 'border-teal-300 bg-white'
                        : 'border-sun-500 bg-sun-300'
                    }`}
                  />
                  {index < dayPlan.length - 1 && <span className="mt-1 w-0.5 flex-1 bg-teal-200" />}
                </div>
                <div
                  className={`mb-1 flex-1 rounded-2xl border px-4 py-3 ${
                    block.rest ? 'border-teal-100 bg-white/60' : 'border-sun-200 bg-white'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-display text-sm font-extrabold text-teal-900">
                      {block.title}
                    </span>
                    <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-bold text-teal-700">
                      {block.time}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-cocoa/60">
                    {block.place} · {block.game}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="built" className="container-x scroll-mt-24 py-14 sm:py-16">
        <div className="max-w-3xl">
          <span className="eyebrow">
            <BoxIcon className="h-4 w-4" />
            How it’s built
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold text-teal-950 sm:text-4xl">
            How it’s built
          </h2>
          <p className="mt-3 text-cocoa/70">
            The planned hardware is a small hub-and-stations system that keeps the day moving
            through cues, puzzles and protected rest.
          </p>
          <div className="mt-6 overflow-hidden rounded-3xl border border-teal-100 bg-white shadow-card">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">
                Planned components and rough first-production estimates
              </caption>
              <thead>
                <tr className="bg-teal-50/70">
                  <th scope="col" className="px-4 py-3 font-display text-sm font-extrabold text-teal-950">
                    Component
                  </th>
                  <th scope="col" className="px-4 py-3 font-display text-sm font-extrabold text-teal-950">
                    Does
                  </th>
                  <th scope="col" className="px-4 py-3 text-right font-display text-sm font-extrabold text-teal-950">
                    Rough first-run estimate (INR)
                  </th>
                </tr>
              </thead>
              <tbody>
                {plannedComponents.map((item) => (
                  <tr key={item.component} className="border-t border-teal-100">
                    <td className="px-4 py-3 font-display font-extrabold text-teal-900">
                      {item.component}
                    </td>
                    <td className="px-4 py-3 text-cocoa/75">{item.does}</td>
                    <td className="px-4 py-3 text-right font-display font-extrabold text-teal-900">
                      {item.estimate}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs font-semibold text-cocoa/60">
            Estimates are rough for a first production run, not final pricing.
          </p>
        </div>
      </section>

      <section id="fun" className="container-x py-14 sm:py-16">
        <div className="max-w-3xl">
          <span className="eyebrow">
            <GameIcon className="h-4 w-4" />
            Stays fun for weeks
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold text-teal-950 sm:text-4xl">
            14-day game grid
          </h2>
          <p className="mt-3 text-cocoa/70">
            Each day names a game from the library with its difficulty. The plan adapts when the dog
            solves games quickly or ignores them; stations lock during rest.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 14 }, (_, index) => {
              const game = games[index % games.length]
              return (
                <div key={index} className="card-soft p-5">
                  <span className="eyebrow">Day {index + 1}</span>
                  <h3 className="mt-3 font-display text-xl font-extrabold text-teal-900">{game.name}</h3>
                  <span
                    className={`mt-4 inline-flex rounded-full px-2.5 py-1 text-[0.65rem] font-extrabold uppercase tracking-[0.08em] ${difficultyTone(
                      game.difficulty,
                    )}`}
                  >
                    {game.difficulty}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section id="games" className="scroll-mt-24 bg-teal-50/60 py-14 sm:py-16">
        <div className="container-x">
          <div className="max-w-2xl">
            <span className="eyebrow">
              <GameIcon className="h-4 w-4" />
              Game library
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-teal-950 sm:text-4xl">
              Ten games, and a system that knows when to level up
            </h2>
            <p className="mt-3 text-cocoa/70">
              Each feed uses one game. Solve it quickly three times in a row and the plan moves up
              a level. Ignore it twice and the plan eases back — with a friendly note to you.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {games.map((game) => (
              <div key={game.name} className="card-soft p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-lg font-extrabold text-teal-900">{game.name}</h3>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-[0.65rem] font-extrabold uppercase tracking-[0.08em] ${difficultyTone(
                      game.difficulty,
                    )}`}
                  >
                    {game.difficulty}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-cocoa/70">{game.how}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3 rounded-2xl border border-teal-100 bg-white p-4 text-xs font-bold text-teal-700">
            <span className="inline-flex items-center gap-1.5">
              <SoundIcon className="h-4 w-4" /> Chime cue
            </span>
            <span className="inline-flex items-center gap-1.5">
              <LightIcon className="h-4 w-4" /> Blue or yellow light
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ScentIcon className="h-4 w-4" /> Scent cue
            </span>
            <span className="inline-flex items-center gap-1.5">
              <PawIcon className="h-4 w-4" /> Optional scent trail
            </span>
          </div>
        </div>
      </section>

      <section id="safety" className="container-x scroll-mt-24 py-14 sm:py-16">
        <div className="max-w-2xl">
          <span className="eyebrow">
            <ShieldIcon className="h-4 w-4" />
            Safety and care
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold text-teal-950 sm:text-4xl">
            Calm by design, honest by default
          </h2>
          <p className="mt-3 text-cocoa/70">
            Woof Dost is a concept product. The shop demonstrates the experience. It does not
            diagnose illness or treat anxiety. Owners should consult a vet or trainer about health
            or behaviour concerns. Feeding plans should be confirmed with the dog’s vet, especially
            for dogs with medical or special dietary needs.
          </p>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <div className="rounded-3xl border border-teal-100 bg-white p-6 shadow-card">
            <h3 className="flex items-center gap-2 font-display text-xl font-extrabold text-teal-900">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-teal-100 text-teal-700">
                <CheckIcon className="h-4 w-4" />
              </span>
              Please do
            </h3>
            <ul className="mt-4 space-y-3">
              {safetyDos.map((item) => (
                <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-cocoa/75">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-sun-200 bg-sun-50/60 p-6 shadow-card">
            <h3 className="flex items-center gap-2 font-display text-xl font-extrabold text-teal-900">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-sun-200 text-teal-950">
                <XIcon className="h-4 w-4" />
              </span>
              Please don’t
            </h3>
            <ul className="mt-4 space-y-3">
              {safetyDonts.map((item) => (
                <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-cocoa/75">
                  <XIcon className="mt-0.5 h-4 w-4 shrink-0 text-sun-700" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="specs" className="scroll-mt-24 bg-teal-50/60 py-14 sm:py-16">
        <div className="container-x grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <span className="eyebrow">
              <BoxIcon className="h-4 w-4" />
              Specifications
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-teal-950 sm:text-4xl">
              The details, plainly
            </h2>
            <p className="mt-3 text-cocoa/70">
              Woof Dost is a concept design. These specifications describe how the system is meant
              to work.
            </p>
            <div className="mt-5 flex flex-wrap gap-2 text-xs font-bold text-teal-700">
              <span className="rounded-full bg-white px-3 py-1.5">USB-C rechargeable</span>
              <span className="rounded-full bg-white px-3 py-1.5">Sealed batteries</span>
              <span className="rounded-full bg-white px-3 py-1.5">Food-grade materials</span>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-teal-100 bg-white shadow-card">
            <dl>
              {specs.map(([term, detail], index) => (
                <div
                  key={term}
                  className={`grid gap-1 px-5 py-4 sm:grid-cols-[0.8fr_1.2fr] sm:gap-4 ${
                    index % 2 === 0 ? 'bg-white' : 'bg-teal-50/50'
                  }`}
                >
                  <dt className="font-display text-sm font-extrabold text-teal-900">{term}</dt>
                  <dd className="text-sm text-cocoa/70">{detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section id="box" className="container-x scroll-mt-24 py-14 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <span className="eyebrow">
              <BoxIcon className="h-4 w-4" />
              What’s in the box
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-teal-950 sm:text-4xl">
              Woof Dost Full
            </h2>
            <p className="mt-3 text-cocoa/70">
              Everything you need for a five-room day, plus the guides to teach the game gently.
            </p>
            <ul className="mt-6 space-y-2.5">
              {inTheBox.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm font-semibold text-cocoa/80">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-teal-100 text-teal-700">
                    <CheckIcon className="h-3.5 w-3.5" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <button type="button" onClick={handleAdd} className="btn-primary mt-7">
              <PawIcon className="h-4 w-4" />
              Add the Full system · {formatPrice(product.price)}
            </button>
          </div>

          <div className="relative">
            <div className="absolute -inset-3 -z-10 -rotate-1 rounded-[3rem] bg-sun-200/60" />
            <SmartImage
              src="/images/modules.jpg"
              alt="The puzzle modules and accessories included with Woof Dost Full"
              label="Puzzle modules and accessories"
              className="aspect-[4/3] w-full rounded-[2.5rem] border-8 border-white shadow-soft"
            />
            <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3 rounded-2xl bg-white/95 p-3 shadow-card backdrop-blur">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-teal-100 text-teal-700">
                <CameraIcon className="h-5 w-5" />
              </span>
              <p className="text-xs font-semibold leading-relaxed text-cocoa/75">
                Already have a camera? Woof Dost also works with ONVIF / RTSP cameras and a spare
                phone — no extra hardware needed.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 bg-teal-50/60 py-14 sm:py-16">
        <div className="container-x grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <span className="eyebrow">
              <SparklesIcon className="h-4 w-4" />
              Good questions
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-teal-950 sm:text-4xl">
              Things owners ask
            </h2>
            <p className="mt-3 text-cocoa/70">
              Still wondering about something? The quiz is a friendly place to start, or browse
              the shop to compare bundles.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link to="/quiz" className="btn-secondary">
                Take the quiz
              </Link>
              <Link to="/shop" className="btn-ghost">
                Shop all
              </Link>
            </div>
          </div>

          <div className="space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-2xl border border-teal-100 bg-white p-5 shadow-card"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-extrabold text-teal-900 [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-teal-100 text-teal-700 transition group-open:rotate-45">
                    <PlusIcon className="h-4 w-4" />
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-cocoa/70">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-14 sm:py-16">
        <div className="flex flex-col items-center gap-4 rounded-4xl bg-sun-300 p-8 text-center shadow-soft sm:p-12">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-teal-950 text-sun-300">
            <PawIcon className="h-6 w-6" />
          </span>
          <h2 className="max-w-2xl font-display text-3xl font-extrabold text-teal-950 sm:text-4xl">
            Give your dog a day worth sniffing out.
          </h2>
          <p className="max-w-xl font-semibold text-teal-950/75">
            The Full system brings five stations, five games and a calmer working day together.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button type="button" onClick={handleAdd} className="btn-primary">
              <PawIcon className="h-4 w-4" />
              Add to cart · {formatPrice(product.price)}
            </button>
            <Link
              to="/cart"
              className="inline-flex items-center gap-2 rounded-full border-2 border-teal-950/30 px-6 py-3 font-bold text-teal-950 transition hover:bg-white/40"
            >
              View cart
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-teal-100 bg-cream/95 p-3 shadow-lg lg:hidden">
        <div className="container-x flex items-center justify-between gap-3">
          <div>
            <p className="font-display text-sm font-extrabold text-teal-950">{product.name}</p>
            <p className="text-xs font-bold text-teal-700">{formatPrice(product.price * qty)}</p>
          </div>
          <button type="button" onClick={handleAdd} className={added ? 'btn-sun' : 'btn-primary'}>
            {added ? (
              <>
                <CheckIcon className="h-4 w-4" />
                Added to cart
              </>
            ) : (
              <>
                <PawIcon className="h-4 w-4" />
                Add {qty > 1 ? `${qty} ` : ''}to cart · {formatPrice(product.price * qty)}
              </>
            )}
          </button>
        </div>
      </div>
    </>
  )
}
