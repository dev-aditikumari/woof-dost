import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import SmartImage from '../components/SmartImage'
import ProductCard from '../components/ProductCard'
import {
  ArrowRightIcon,
  BellIcon,
  CameraIcon,
  ClockIcon,
  GameIcon,
  HomeIcon,
  LightIcon,
  PawIcon,
  ScentIcon,
  ShieldIcon,
  SoundIcon,
  SparklesIcon,
} from '../components/Icons'
import { dayPlan, games, getProduct } from '../data/products'

const pitches = [
  {
    icon: ClockIcon,
    title: 'Plans the whole day',
    text: 'Five little meals, spread out with 20–45 minutes of protected rest in between — not one toy session and hours of boredom.',
  },
  {
    icon: HomeIcon,
    title: 'Moves the fun around',
    text: 'Each portion waits in a different room. Sound, light and scent lead your dog from one small challenge to the next.',
  },
  {
    icon: BellIcon,
    title: 'Keeps you close',
    text: 'Gentle behaviour alerts, an on-demand live look-in, and a one-tap “ask someone to check” button for peace of mind.',
  },
]

const cues = [
  {
    icon: SoundIcon,
    title: 'A sound only that station makes',
    text: 'Every station has its own short chime. After a few days, your dog links the chime with the place — and the snack.',
  },
  {
    icon: LightIcon,
    title: 'Blue or yellow light',
    text: 'Dogs see blue and yellow clearly. The live station glows in one of those colours; red and green are never used.',
  },
  {
    icon: ScentIcon,
    title: 'A faint scent of dinner',
    text: 'The station releases a little food scent from its chamber. Scent is a dog’s strongest sense, so this cue does most of the work.',
  },
]

const featured = ['starter', 'full', 'extra-station']

const dayPlanSteps = [
  {
    id: 'kitchen',
    time: '9:15',
    room: 'Kitchen',
    station: 'Feed 1 · Chime Chase',
    caption: 'Chime, light and scent guide the dog to the Kitchen. Rest: stations locked.',
  },
  {
    id: 'hallway',
    time: '11:30',
    room: 'Hallway',
    station: 'Feed 2 · Sniff Scatter',
    caption: 'Chime, light and scent guide the dog through the Hallway. Rest: stations locked.',
  },
  {
    id: 'living-room',
    time: '2:00',
    room: 'Living Room',
    station: 'Feed 3 · Lid Lift',
    caption: 'Chime, light and scent guide the dog to the Living Room. Rest: stations locked.',
  },
  {
    id: 'balcony',
    time: '4:30',
    room: 'Balcony',
    station: 'Feed 4 · Slide Tray',
    caption: 'Chime, light and scent guide the dog to the Balcony. Rest: stations locked.',
  },
  {
    id: 'front-door',
    time: '6:10',
    room: 'Front Door',
    station: 'Feed 5 · Welcome Home',
    caption: 'Chime, light and scent guide the dog to the Front Door. Rest: stations locked.',
  },
]

function difficultyTone(difficulty) {
  if (difficulty.startsWith('Hard')) return 'bg-orange-100 text-orange-800'
  if (difficulty.startsWith('Medium')) return 'bg-sun-100 text-sun-800'
  return 'bg-teal-100 text-teal-800'
}

function FogIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M6 18a3 3 0 0 1-3-3 7 7 0 0 1 13-5 4 4 0 0 0-3 12H6z" />
      <path d="M15 18a3 3 0 0 1-3-3 7 7 0 0 1 13-5" />
    </svg>
  )
}

export default function Home() {
  const [dayPlanPlaying, setDayPlanPlaying] = useState(false)
  const [dayPlanStep, setDayPlanStep] = useState(0)

  useEffect(() => {
    if (!dayPlanPlaying) return undefined
    const timer = window.setInterval(() => {
      setDayPlanStep((current) => (current + 1) % dayPlanSteps.length)
    }, 3000)
    return () => window.clearInterval(timer)
  }, [dayPlanPlaying])

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sun-200/50 blur-3xl" />
        <div className="pointer-events-none absolute -left-24 top-40 h-72 w-72 rounded-full bg-teal-200/50 blur-3xl" />

        <div className="container-x relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <span className="eyebrow">
              <SparklesIcon className="h-4 w-4" />
              Smart feeding · happy dog
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.05] text-teal-950 sm:text-5xl lg:text-6xl">
              Turn mealtime into a{' '}
              <span className="relative inline-block">
                <span className="relative z-10">day-long</span>
                <span className="absolute inset-x-0 bottom-1 z-0 h-4 rounded-full bg-sun-300/80 sm:h-5" />
              </span>{' '}
              treasure hunt.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-cocoa/75">
              Woof Dost hides your dog’s daily meal across five smart feeding stations around
              your home. Each one unlocks in turn, guiding your dog with sound, light and scent —
              then everything rests, quietly, until the next little adventure.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/shop" className="btn-primary">
                Shop the bundles
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link to="/quiz" className="btn-secondary">
                <PawIcon className="h-4 w-4" />
                Plan my dog's day
              </Link>
              <Link to="/demo-lab" className="btn-secondary">
                <CameraIcon className="h-4 w-4" />
                See the app demo
              </Link>
            </div>

            <dl className="mt-9 grid max-w-lg grid-cols-3 gap-3">
              {[
                ['5', 'smart stations'],
                ['20–45', 'minutes of rest'],
                ['3 days', 'to learn the game'],
              ].map(([value, label]) => (
                <div key={label} className="rounded-2xl border border-teal-100 bg-white/70 p-3">
                  <dt className="font-display text-xl font-extrabold text-teal-800">{value}</dt>
                  <dd className="mt-0.5 text-xs font-bold text-cocoa/60">{label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 -z-10 rotate-2 rounded-[3rem] bg-sun-200/60" />
            <SmartImage
              src="/images/hero.jpg"
              alt="A happy dog beside the Woof Dost feeding stations at home"
              label="Woof Dost at home"
              eager
              className="aspect-[5/4] w-full rounded-[2.5rem] border-8 border-white shadow-soft"
            />

            <div className="absolute -left-4 top-6 hidden items-center gap-3 rounded-2xl border border-teal-100 bg-white/95 p-3 pr-4 shadow-card sm:flex">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-teal-100 text-teal-700">
                <BellIcon className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-[0.65rem] font-extrabold uppercase tracking-[0.14em] text-teal-600">
                  Station 2 is live
                </span>
                <span className="block text-sm font-bold text-teal-950">Hallway · sniff time</span>
              </span>
            </div>

            <div className="absolute -bottom-5 right-2 hidden items-center gap-3 rounded-2xl border border-teal-100 bg-white/95 p-3 pr-4 shadow-card sm:flex">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-sun-200 text-teal-900">
                <ClockIcon className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-[0.65rem] font-extrabold uppercase tracking-[0.14em] text-teal-600">
                  Rest time
                </span>
                <span className="block text-sm font-bold text-teal-950">30 minutes of quiet</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x pb-4">
        <div className="grid gap-4 md:grid-cols-3">
          {pitches.map((pitch) => (
            <div key={pitch.title} className="card-soft p-6">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-teal-100 text-teal-700">
                <pitch.icon className="h-6 w-6" />
              </span>
              <h2 className="mt-4 font-display text-xl font-extrabold text-teal-900">
                {pitch.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-cocoa/70">{pitch.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x py-16 sm:py-20">
        <div className="rounded-4xl border border-teal-100 bg-white p-6 shadow-card sm:p-10">
          <span className="eyebrow">
            <PawIcon className="h-4 w-4" />
            Why Woof Dost is different
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold text-teal-950 sm:text-4xl">
            Puzzle toys, automatic feeders and pet cameras each do only one thing.
          </h2>
          <p className="mt-3 max-w-2xl text-cocoa/70">
            While Woof Dost plans the whole day — feeds, rest, games and cues — the others solve one
            slice. That is the difference.
          </p>
        </div>
      </section>

      <section className="container-x py-16 sm:py-20">
        <div className="rounded-4xl border border-teal-100 bg-white p-6 shadow-card sm:p-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="eyebrow">
                <FogIcon className="h-4 w-4" />
                A Day with Woof Dost
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold text-teal-950 sm:text-4xl">
                A Day with Woof Dost
              </h2>
              <p className="mt-3 max-w-2xl text-cocoa/70">
                Follow the fog to each feeding station, then keep the home in rest mode between feeds.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => setDayPlanPlaying(false)} className="btn-secondary">
                Pause
              </button>
              <button
                type="button"
                onClick={() => {
                  setDayPlanStep(0)
                  setDayPlanPlaying(false)
                }}
                className="btn-secondary"
              >
                Restart
              </button>
              <button type="button" onClick={() => setDayPlanPlaying(true)} className="btn-primary">
                Play
              </button>
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {dayPlanSteps.map((step, index) => {
              const active = index === dayPlanStep
              return (
                <div
                  key={step.id}
                  className={`relative overflow-hidden rounded-3xl border p-5 transition ${
                    active ? 'border-blue-500 bg-blue-50' : 'border-teal-100 bg-white'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="eyebrow">{step.room}</span>
                      <h3 className="mt-3 font-display text-xl font-extrabold text-teal-950">{step.station}</h3>
                      <p className="mt-2 text-sm font-semibold text-cocoa/70">{step.caption}</p>
                    </div>
                    <FogIcon className={`h-8 w-8 ${active ? 'text-blue-500' : 'text-teal-700'}`} />
                  </div>
                  {active && (
                    <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-blue-500 px-2 py-1 text-[0.6rem] font-extrabold uppercase tracking-[0.08em] text-white">
                      Active · flowing blue
                    </span>
                  )}
                </div>
              )
            })}
          </div>

          <div className="mt-6 rounded-3xl border border-teal-100 bg-teal-50 p-5 text-center">
            <div className="flex items-center justify-center gap-2">
              <ClockIcon className="h-5 w-5 text-teal-700" />
              <span className="font-display text-4xl font-extrabold text-teal-950">{dayPlanSteps[dayPlanStep].time}</span>
            </div>
            <p className="mt-2 text-sm font-semibold text-cocoa/70">{dayPlanSteps[dayPlanStep].caption}</p>
            <p className="mt-1 text-xs font-bold uppercase tracking-[0.12em] text-teal-700">{dayPlanSteps[dayPlanStep].room}</p>
          </div>
        </div>
      </section>

      <section className="container-x py-16 sm:py-20">
        <div className="rounded-4xl border border-teal-100 bg-white p-6 shadow-card sm:p-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="eyebrow">
                <ClockIcon className="h-4 w-4" />
                A day with Woof Dost
              </span>
              <h2 className="mt-4 max-w-xl font-display text-3xl font-extrabold text-teal-950 sm:text-4xl">
                Short, rewarding bursts. Protected rest in between.
              </h2>
              <p className="mt-3 max-w-2xl text-cocoa/70">
                Here is a sample day for an owner who leaves at 9:00 and comes home at 6:30.
                Rest is part of the plan — a dog sleeps 12–14 hours a day.
              </p>
            </div>
            <Link to="/quiz" className="btn-secondary shrink-0">
              Build my plan
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 flex gap-4 overflow-x-auto pb-3">
            {dayPlan.map((block) => (
              <div
                key={`${block.time}-${block.title}`}
                className={`min-w-[215px] flex-1 rounded-3xl border p-4 ${
                  block.rest
                    ? 'border-teal-100 bg-teal-50/70'
                    : 'border-sun-200 bg-sun-50/70'
                }`}
              >
                <span
                  className={`inline-block rounded-full px-2.5 py-1 text-[0.68rem] font-extrabold uppercase tracking-[0.1em] ${
                    block.rest ? 'bg-teal-100 text-teal-700' : 'bg-sun-200 text-teal-950'
                  }`}
                >
                  {block.time}
                </span>
                <h3 className="mt-3 font-display text-base font-extrabold leading-tight text-teal-950">
                  {block.title}
                </h3>
                <p className="mt-1 text-xs font-semibold text-cocoa/60">{block.place}</p>
                <p className="mt-3 flex items-center gap-1.5 text-xs font-bold text-teal-700">
                  {block.rest ? (
                    <ClockIcon className="h-3.5 w-3.5" />
                  ) : (
                    <GameIcon className="h-3.5 w-3.5" />
                  )}
                  {block.game}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x pb-16 sm:pb-20">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="eyebrow">
              <PawIcon className="h-4 w-4" />
              Featured bundles
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-teal-950 sm:text-4xl">
              Pick a starting point
            </h2>
            <p className="mt-3 max-w-xl text-cocoa/70">
              Every bundle begins with a PawHub and grows with your home. Add stations and
              modules whenever you like.
            </p>
          </div>
          <Link to="/shop" className="btn-ghost shrink-0">
            See all products
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((id) => {
            const product = getProduct(id)
            return product ? <ProductCard key={id} product={product} /> : null
          })}
        </div>
      </section>

      <section className="container-x pb-16 sm:pb-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="relative order-2 lg:order-1">
            <div className="absolute -inset-3 -z-10 -rotate-2 rounded-[3rem] bg-teal-200/60" />
            <SmartImage
              src="/images/lifestyle.jpg"
              alt="A dog resting comfortably at home while the owner is away"
              label="A calmer day at home"
              className="aspect-[4/3] w-full rounded-[2.5rem] border-8 border-white shadow-soft"
            />
            <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-teal-950/85 p-4 text-cream backdrop-blur sm:left-6 sm:right-auto sm:max-w-xs">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-sun-300">
                3-day onboarding
              </p>
              <p className="mt-1 text-sm font-semibold leading-relaxed">
                You teach the game first — in plain sight, then around the house, then with short
                absences. Away mode unlocks only when your dog is ready.
              </p>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <span className="eyebrow">
              <SoundIcon className="h-4 w-4" />
              Cues dogs already understand
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-teal-950 sm:text-4xl">
              No reading directions. Just following their nose.
            </h2>
            <div className="mt-6 space-y-4">
              {cues.map((cue) => (
                <div key={cue.title} className="flex gap-4 rounded-2xl border border-teal-100 bg-white p-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-sun-100 text-sun-700">
                    <cue.icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-extrabold text-teal-900">
                      {cue.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-cocoa/70">{cue.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/product#how" className="btn-ghost mt-5">
              See how it works
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="container-x pb-16 sm:pb-20">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="eyebrow">
              <GameIcon className="h-4 w-4" />
              The game library
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-teal-950 sm:text-4xl">
              Ten little challenges, one happy dog
            </h2>
            <p className="mt-3 max-w-xl text-cocoa/70">
              Each meal uses one game. The Day Plan rotates through them and only raises the
              difficulty when your dog keeps succeeding.
            </p>
          </div>
          <Link to="/product#games" className="btn-ghost shrink-0">
            Full game library
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {games.map((game) => (
            <div key={game.name} className="rounded-2xl border border-teal-100 bg-white p-4">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-display text-sm font-extrabold text-teal-900">{game.name}</h3>
                <span
                  className={`shrink-0 rounded-full px-2 py-0.5 text-[0.6rem] font-extrabold uppercase tracking-[0.08em] ${difficultyTone(
                    game.difficulty,
                  )}`}
                >
                  {game.difficulty}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-cocoa/65">{game.how}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x pb-16 sm:pb-20">
        <div className="relative overflow-hidden rounded-4xl bg-sun-300 p-8 shadow-soft sm:p-12">
          <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/30" />
          <div className="pointer-events-none absolute -bottom-16 left-1/3 h-56 w-56 rounded-full bg-white/20" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-teal-950/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-teal-950">
                <PawIcon className="h-4 w-4" />
                Plan My Dog’s Day
              </span>
              <h2 className="mt-4 max-w-2xl font-display text-3xl font-extrabold leading-tight text-teal-950 sm:text-4xl">
                Tell us about your dog. We’ll sketch a day that fits.
              </h2>
              <p className="mt-3 max-w-xl font-semibold text-teal-950/75">
                Your hours away, your dog’s size, age and energy — a few friendly questions and
                you’ll get a sample Day Plan plus a bundle recommendation.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/quiz"
                  className="inline-flex items-center gap-2 rounded-full bg-teal-950 px-6 py-3 font-bold text-cream transition hover:-translate-y-0.5 hover:bg-teal-900"
                >
                  Take the quiz
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-teal-950/30 px-6 py-3 font-bold text-teal-950 transition hover:bg-white/40"
                >
                  Browse bundles
                </Link>
              </div>
            </div>

            <div className="rounded-3xl bg-white/85 p-5 shadow-card backdrop-blur">
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-teal-600">
                Sample result
              </p>
              <p className="mt-1 font-display text-lg font-extrabold text-teal-950">
                Bruno · medium · 4 years
              </p>
              <div className="mt-4 space-y-2 text-sm font-semibold text-cocoa/75">
                <p className="flex items-center justify-between gap-3 rounded-xl bg-teal-50 px-3 py-2">
                  <span>Feeds per day</span>
                  <span className="font-extrabold text-teal-800">5</span>
                </p>
                <p className="flex items-center justify-between gap-3 rounded-xl bg-teal-50 px-3 py-2">
                  <span>Rest between</span>
                  <span className="font-extrabold text-teal-800">30 min</span>
                </p>
                <p className="flex items-center justify-between gap-3 rounded-xl bg-sun-50 px-3 py-2">
                  <span>Recommended</span>
                  <span className="font-extrabold text-teal-800">Woof Dost Full</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x pb-20">
        <div className="overflow-hidden rounded-4xl bg-teal-950 text-cream shadow-soft">
          <div className="grid items-center gap-8 p-8 sm:p-12 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-teal-900 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-sun-300">
                <CameraIcon className="h-4 w-4" />
                Demo Lab
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold text-cream sm:text-4xl">
                Peek inside the app — honestly labelled as a demo.
              </h2>
              <p className="mt-3 max-w-xl text-teal-200/90">
                The shop is real, the hardware is a concept, and the Demo Lab is a simulation.
                Try the Day Plan, a sample behaviour alert, a mock video call and a watch-list.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/demo-lab" className="btn-sun">
                  Open the Demo Lab
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <Link
                  to="/product"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-teal-700 px-6 py-3 font-bold text-teal-100 transition hover:bg-teal-900"
                >
                  Meet Woof Dost
                </Link>
              </div>
            </div>

            <div className="rounded-3xl border border-teal-800 bg-teal-900/80 p-5">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-sun-300 text-teal-950">
                  <BellIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[0.65rem] font-extrabold uppercase tracking-[0.14em] text-sun-300">
                    Sample alert · simulated
                  </p>
                  <p className="text-sm font-bold text-cream">Bruno hasn’t eaten since 11:30.</p>
                </div>
              </div>
              <p className="mt-3 text-sm text-teal-200/90">
                You may want to check on him. View the short clip, or start a live look-in.
              </p>
              <div className="mt-4 flex gap-2">
                <span className="rounded-full bg-teal-800 px-3 py-1.5 text-xs font-bold text-teal-100">
                  View clip
                </span>
                <span className="rounded-full bg-sun-300 px-3 py-1.5 text-xs font-bold text-teal-950">
                  Check on my dog
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x pb-4">
        <div className="flex flex-col items-center gap-3 rounded-3xl border border-teal-100 bg-white p-8 text-center shadow-card">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-teal-100 text-teal-700">
            <ShieldIcon className="h-6 w-6" />
          </span>
          <h2 className="font-display text-2xl font-extrabold text-teal-950">
            Built around calm, safe routines
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-cocoa/70">
            Quiet chimes, chew-resistant food-grade materials, sealed batteries, and behaviour
            alerts with neutral wording. Woof Dost supports routines — it never diagnoses or
            treats. Please confirm feeding plans with your vet.
          </p>
          <Link to="/product#safety" className="btn-ghost mt-1">
            Read the safety notes
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  )
}
