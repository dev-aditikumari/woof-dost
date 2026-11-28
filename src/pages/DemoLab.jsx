import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import DayPlanTimeline from '../components/DayPlanTimeline'
import SmartImage from '../components/SmartImage'
import {
  formatClock,
  getPlanMoment,
  getSamplePlan,
  readDayPlan,
  readVoiceEnabled,
  readWatchlist,
  saveVoiceEnabled,
  saveWatchlist,
} from '../lib/dayPlan'
import {
  ArrowRightIcon,
  BellIcon,
  CameraIcon,
  CheckIcon,
  ClockIcon,
  CloseIcon,
  MicIcon,
  MicOffIcon,
  PawIcon,
  PhoneOffIcon,
  PlayIcon,
  PlusIcon,
  ShieldIcon,
  SoundIcon,
  SparklesIcon,
  XIcon,
} from '../components/Icons'

function formatTimer(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

function Modal({ title, onClose, children }) {
  useEffect(() => {
    function handleKey(event) {
      if (event.key === 'Escape') onClose()
    }
    const previousOverflow = document.body.style.overflow
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = previousOverflow
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-teal-950/70 p-4"
      role="presentation"
      onMouseDown={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-4xl bg-cream p-4 shadow-soft sm:p-5"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="font-display text-lg font-extrabold text-teal-950">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="grid h-9 w-9 place-items-center rounded-full bg-white text-cocoa/60 transition hover:text-teal-800"
            aria-label="Close dialog"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

export default function DemoLab() {
  const [savedPlan] = useState(() => readDayPlan())
  const [plan] = useState(() => savedPlan || getSamplePlan())
  const [currentMin, setCurrentMin] = useState(() => plan.blocks[0]?.startMin ?? plan.leaveMin)
  const [clipOpen, setClipOpen] = useState(false)
  const [callOpen, setCallOpen] = useState(false)
  const [muted, setMuted] = useState(false)
  const [callSeconds, setCallSeconds] = useState(0)
  const [watchlist, setWatchlist] = useState(() => readWatchlist())
  const [newBehaviour, setNewBehaviour] = useState('')
  const [watchError, setWatchError] = useState('')
  const [voiceOn, setVoiceOn] = useState(() => readVoiceEnabled())

  const { active, next } = getPlanMoment(plan.blocks, currentMin)
  const feedBlocks = plan.blocks.filter((block) => block.type === 'feed')
  const alertTime = feedBlocks[1]?.time || feedBlocks[0]?.time || 'this morning'

  useEffect(() => {
    saveWatchlist(watchlist)
  }, [watchlist])

  useEffect(() => {
    saveVoiceEnabled(voiceOn)
  }, [voiceOn])

  useEffect(() => {
    if (!callOpen) return undefined
    setCallSeconds(0)
    const timer = window.setInterval(() => {
      setCallSeconds((seconds) => seconds + 1)
    }, 1000)
    return () => window.clearInterval(timer)
  }, [callOpen])

  const closeClip = useCallback(() => setClipOpen(false), [])
  const endCall = useCallback(() => setCallOpen(false), [])
  const startCall = useCallback(() => {
    setMuted(false)
    setCallSeconds(0)
    setCallOpen(true)
  }, [])

  function addBehaviour(event) {
    event.preventDefault()
    const label = newBehaviour.trim().replace(/\s+/g, ' ')

    if (!label) {
      setWatchError('Type a behaviour to watch.')
      return
    }
    if (label.length > 80) {
      setWatchError('Keep it under 80 characters.')
      return
    }
    if (watchlist.some((item) => item.toLowerCase() === label.toLowerCase())) {
      setWatchError('That behaviour is already on the list.')
      return
    }
    if (watchlist.length >= 10) {
      setWatchError('The watch-list is full. Remove one first.')
      return
    }

    setWatchlist((current) => [...current, label])
    setNewBehaviour('')
    setWatchError('')
  }

  function removeBehaviour(label) {
    setWatchlist((current) => current.filter((item) => item !== label))
  }

  const momentTitle = active ? active.title : next ? `Next: ${next.title}` : 'The day is winding down'
  const momentDetail = active
    ? `${active.range} · ${active.place}${active.type === 'feed' ? ` · ${active.game}` : ''}`
    : next
      ? `Starts ${formatClock(next.startMin)} · ${next.place}`
      : 'All stations are locked until you’re home.'

  return (
    <>
      <section className="relative overflow-hidden border-b border-teal-100 bg-teal-50/60">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-sun-200/60 blur-3xl" />
        <div className="container-x relative py-12 sm:py-16">
          <div className="flex flex-wrap items-center gap-2">
            <span className="eyebrow">
              <CameraIcon className="h-4 w-4" />
              Demo Lab
            </span>
            <span className="rounded-full bg-sun-300 px-3 py-1.5 text-xs font-extrabold uppercase tracking-[0.12em] text-teal-950">
              Simulated demo
            </span>
          </div>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold leading-tight text-teal-950 sm:text-5xl">
            A working day, without leaving the page.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-cocoa/70">
            Move through {plan.dogName}’s Day Plan, see a gentle sample alert, start a mock video
            call and edit a watch-list. The shop is real, the hardware is a concept, and this lab
            is a simulation.
          </p>
          <div className="mt-6 flex flex-wrap gap-2 text-xs font-bold text-teal-800">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5">
              <ClockIcon className="h-3.5 w-3.5" /> Day Plan timeline
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5">
              <BellIcon className="h-3.5 w-3.5" /> Behaviour alert
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5">
              <CameraIcon className="h-3.5 w-3.5" /> Mock video call
            </span>
          </div>
        </div>
      </section>

      <section className="container-x py-10 sm:py-12">
        <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="space-y-6">
            <div className="card-soft p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="eyebrow">
                    <ClockIcon className="h-4 w-4" />
                    Day Plan
                  </span>
                  <h2 className="mt-3 font-display text-2xl font-extrabold text-teal-950 sm:text-3xl">
                    {plan.dogName}’s day
                  </h2>
                  <p className="mt-2 text-sm font-semibold text-cocoa/60">
                    {plan.durationLabel} away · {plan.feeds} feeds · {plan.minRest} min minimum rest
                  </p>
                </div>
                <div className="flex flex-col items-start gap-1 sm:items-end">
                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-extrabold uppercase tracking-[0.1em] ${
                      savedPlan ? 'bg-teal-100 text-teal-800' : 'bg-sun-100 text-sun-800'
                    }`}
                  >
                    {savedPlan ? 'From your quiz' : 'Sample plan'}
                  </span>
                  <Link
                    to="/quiz"
                    className="inline-flex items-center gap-1 text-xs font-bold text-teal-600 transition hover:text-teal-800"
                  >
                    {savedPlan ? 'Edit answers' : 'Build your own'}
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              <div className="mt-5">
                <DayPlanTimeline blocks={plan.blocks} currentMin={currentMin} />
              </div>
            </div>

            <div className="card-soft p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="eyebrow">
                    <SparklesIcon className="h-4 w-4" />
                    Move through the day
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-cocoa/65">
                    Drag the slider to see what the app would show at that moment.
                  </p>
                </div>
                <span className="shrink-0 rounded-2xl bg-teal-950 px-3 py-2 font-display text-lg font-extrabold text-sun-200">
                  {formatClock(currentMin)}
                </span>
              </div>

              <label className="mt-4 block">
                <span className="sr-only">Time of day</span>
                <input
                  type="range"
                  min={plan.leaveMin}
                  max={plan.returnMin}
                  step={5}
                  value={currentMin}
                  onChange={(event) => setCurrentMin(Number(event.target.value))}
                  className="h-2 w-full cursor-pointer appearance-none rounded-full bg-teal-100 accent-teal-600"
                />
              </label>
              <div className="mt-1 flex justify-between text-[0.65rem] font-extrabold uppercase tracking-[0.08em] text-cocoa/45">
                <span>{formatClock(plan.leaveMin)}</span>
                <span>{formatClock(plan.returnMin)}</span>
              </div>

              <div
                className={`mt-4 rounded-2xl border p-4 ${
                  active && !active.rest ? 'border-sun-200 bg-sun-50' : 'border-teal-100 bg-teal-50'
                }`}
              >
                <p className="text-[0.65rem] font-extrabold uppercase tracking-[0.12em] text-teal-600">
                  At this moment
                </p>
                <p className="mt-1 font-display text-lg font-extrabold text-teal-950">
                  {momentTitle}
                </p>
                <p className="mt-1 text-xs font-semibold leading-relaxed text-cocoa/65">
                  {momentDetail}
                </p>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-3xl border border-sun-200 bg-gradient-to-br from-sun-50 via-cream to-teal-50 p-5 shadow-card sm:p-6">
              <div className="flex items-start gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-sun-200 text-teal-950">
                  <BellIcon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-sun-200 px-3 py-1 text-[0.65rem] font-extrabold uppercase tracking-[0.12em] text-teal-950">
                    <BellIcon className="h-3.5 w-3.5" />
                    Sample behaviour alert
                  </span>
                  <p className="mt-3 font-display text-xl font-extrabold leading-snug text-teal-950">
                    “{plan.dogName} hasn’t eaten since {alertTime}. You may want to check.”
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-cocoa/65">
                    A neutral observation, never a diagnosis. You choose what happens next.
                  </p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <button type="button" onClick={() => setClipOpen(true)} className="btn-secondary">
                  <PlayIcon className="h-4 w-4" />
                  View short clip
                </button>
                <button type="button" onClick={startCall} className="btn-primary">
                  <CameraIcon className="h-4 w-4" />
                  Check on {plan.dogName}
                </button>
              </div>
            </div>

            <div className="card-soft p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="eyebrow">
                    <BellIcon className="h-4 w-4" />
                    Watch-list
                  </span>
                  <h2 className="mt-3 font-display text-2xl font-extrabold text-teal-950">
                    What should we keep an eye on?
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-cocoa/65">
                    Add or remove behaviours. Alerts are observations, never diagnoses.
                  </p>
                </div>
                <span className="rounded-full bg-teal-50 px-3 py-1.5 text-xs font-extrabold text-teal-700">
                  {watchlist.length} watching
                </span>
              </div>

              <form onSubmit={addBehaviour} className="mt-4">
                <label htmlFor="new-behaviour" className="sr-only">
                  New behaviour to watch
                </label>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    id="new-behaviour"
                    type="text"
                    value={newBehaviour}
                    onChange={(event) => {
                      setNewBehaviour(event.target.value)
                      setWatchError('')
                    }}
                    maxLength={80}
                    placeholder="e.g. Barking for more than 10 minutes"
                    className="w-full rounded-2xl border-2 border-teal-200 bg-white px-4 py-2.5 text-sm font-semibold text-cocoa placeholder:text-cocoa/35 transition focus:border-teal-500"
                  />
                  <button
                    type="submit"
                    className="btn-primary shrink-0 px-5 py-2.5 disabled:opacity-50 disabled:hover:translate-y-0"
                    disabled={!newBehaviour.trim()}
                  >
                    <PlusIcon className="h-4 w-4" />
                    Add
                  </button>
                </div>
                {watchError && (
                  <p className="mt-2 flex items-start gap-1 text-xs font-bold text-orange-700" role="alert">
                    <XIcon className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    {watchError}
                  </p>
                )}
              </form>

              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {watchlist.map((item) => (
                  <li
                    key={item}
                    className="flex items-center justify-between gap-2 rounded-2xl border border-teal-100 bg-teal-50/60 px-3 py-2.5"
                  >
                    <span className="flex items-start gap-2 text-sm font-semibold text-cocoa/80">
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                      {item}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeBehaviour(item)}
                      className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-cocoa/40 transition hover:bg-white hover:text-orange-600"
                      aria-label={`Remove ${item}`}
                    >
                      <XIcon className="h-3.5 w-3.5" />
                    </button>
                  </li>
                ))}
              </ul>

              {watchlist.length === 0 && (
                <p className="mt-4 rounded-2xl border border-dashed border-teal-200 bg-white px-4 py-5 text-center text-sm font-semibold text-cocoa/55">
                  Your watch-list is empty. Add something you’d like to keep an eye on.
                </p>
              )}
            </div>
          </div>

          <aside className="space-y-6">
            <div className="card-soft overflow-hidden">
              <SmartImage
                src="/images/lifestyle.jpg"
                alt="A dog resting at home beside a PawStation"
                label="Home camera preview"
                className="aspect-[4/3] w-full"
              />
              <div className="p-5">
                <span className="eyebrow">
                  <CameraIcon className="h-4 w-4" />
                  Live check-in
                </span>
                <h2 className="mt-3 font-display text-2xl font-extrabold text-teal-950">
                  See how the day is going
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-cocoa/65">
                  Start a mock video call with two-way audio. The home device never shows your
                  face.
                </p>
                <button type="button" onClick={startCall} className="btn-primary mt-4 w-full">
                  <CameraIcon className="h-4 w-4" />
                  Start simulated call
                </button>
              </div>
            </div>

            <div className="card-soft p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="eyebrow">
                    <SoundIcon className="h-4 w-4" />
                    Owner voice
                  </span>
                  <h2 className="mt-3 font-display text-2xl font-extrabold text-teal-950">
                    Off by default
                  </h2>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={voiceOn}
                  aria-label="Toggle owner voice"
                  onClick={() => setVoiceOn((value) => !value)}
                  className={`relative h-8 w-14 shrink-0 rounded-full transition ${
                    voiceOn ? 'bg-teal-600' : 'bg-teal-200'
                  }`}
                >
                  <span
                    className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow transition-all ${
                      voiceOn ? 'left-7' : 'left-1'
                    }`}
                  />
                </button>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-cocoa/65">
                Recorded voice can calm some dogs and unsettle others, so it starts off.
              </p>
              <div className="mt-3 rounded-2xl bg-teal-50 p-3 text-xs font-semibold leading-relaxed text-cocoa/70">
                {voiceOn ? (
                  <>
                    On · plays “Puzzle time!” only when a station goes live. If pacing, whining or
                    door-scratching follows, it switches itself off.
                  </>
                ) : (
                  <>Off · no recorded voice plays. You can turn it on when you’re ready.</>
                )}
              </div>
            </div>

            <div className="rounded-3xl border border-teal-100 bg-white p-5 shadow-card">
              <span className="eyebrow">
                <ShieldIcon className="h-4 w-4" />
                What’s real here
              </span>
              <ul className="mt-4 space-y-2.5 text-sm font-semibold text-cocoa/75">
                <li className="flex items-start gap-2">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                  The shop, cart and checkout are real.
                </li>
                <li className="flex items-start gap-2">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                  The hardware is a concept design.
                </li>
                <li className="flex items-start gap-2">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                  This Demo Lab is a simulation.
                </li>
              </ul>
              <p className="mt-3 text-xs font-semibold leading-relaxed text-cocoa/50">
                No real dog is being monitored, and no camera or microphone is used. Alerts are
                behaviour observations, never diagnoses.
              </p>
            </div>

            <div className="rounded-3xl bg-teal-950 p-5 text-white">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-extrabold uppercase tracking-[0.12em] text-sun-200">
                <PawIcon className="h-4 w-4" />
                Ready for your dog?
              </span>
              <p className="mt-3 font-display text-xl font-extrabold leading-snug">
                Build a plan around your hours away, then bring it back here.
              </p>
              <Link to="/quiz" className="btn-sun mt-4 w-full">
                Plan my dog’s day
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {clipOpen && (
        <Modal title="Sample flagged clip" onClose={closeClip}>
          <div className="relative overflow-hidden rounded-3xl bg-teal-950">
            <SmartImage
              src="/images/lifestyle.jpg"
              alt="A dog resting at home"
              label="Simulated clip"
              className="aspect-video w-full"
            />
            <span className="absolute left-3 top-3 rounded-full bg-sun-300 px-3 py-1 text-[0.65rem] font-extrabold uppercase tracking-[0.12em] text-teal-950">
              Simulated clip
            </span>
            <span className="absolute bottom-3 left-3 rounded-full bg-teal-950/80 px-3 py-1 text-xs font-bold text-white">
              {alertTime} · 12 sec
            </span>
          </div>
          <p className="mt-4 text-sm font-semibold leading-relaxed text-cocoa/75">
            “{plan.dogName} hasn’t eaten since {alertTime}. You may want to check.”
          </p>
          <p className="mt-1 text-xs font-semibold leading-relaxed text-cocoa/50">
            In a real alert, a short flagged clip would be attached. This placeholder image keeps
            the demo honest.
          </p>
          <button type="button" onClick={closeClip} className="btn-secondary mt-4 w-full">
            Close clip
          </button>
        </Modal>
      )}

      {callOpen && (
        <Modal title="Simulated video call" onClose={endCall}>
          <div className="relative overflow-hidden rounded-3xl bg-teal-950">
            <SmartImage
              src="/images/lifestyle.jpg"
              alt="A dog resting at home"
              label="Simulated home camera"
              className="aspect-video w-full opacity-90"
            />
            <div className="absolute left-3 top-3 flex flex-wrap gap-2">
              <span className="rounded-full bg-sun-300 px-2.5 py-1 text-[0.65rem] font-extrabold uppercase tracking-[0.1em] text-teal-950">
                Simulated demo
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-950/75 px-2.5 py-1 text-[0.65rem] font-extrabold uppercase tracking-[0.1em] text-white">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-400" />
                Live {formatTimer(callSeconds)}
              </span>
            </div>
            <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-teal-950/80 p-2.5 backdrop-blur">
              <span className="text-xs font-bold text-white/80">
                {muted ? 'Microphone muted' : 'Two-way audio on'}
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setMuted((value) => !value)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-extrabold transition ${
                    muted
                      ? 'bg-sun-300 text-teal-950'
                      : 'bg-white/15 text-white hover:bg-white/25'
                  }`}
                >
                  {muted ? <MicOffIcon className="h-4 w-4" /> : <MicIcon className="h-4 w-4" />}
                  {muted ? 'Unmute' : 'Mute'}
                </button>
                <button
                  type="button"
                  onClick={endCall}
                  className="inline-flex items-center gap-1.5 rounded-full bg-orange-500 px-3 py-2 text-xs font-extrabold text-white transition hover:bg-orange-600"
                >
                  <PhoneOffIcon className="h-4 w-4" />
                  End
                </button>
              </div>
            </div>
          </div>
          <p className="mt-4 text-sm font-semibold leading-relaxed text-cocoa/75">
            You’re checking on {plan.dogName} from the home camera. Nothing is shown on the home
            device, and no owner face appears.
          </p>
          <p className="mt-1 text-xs font-semibold leading-relaxed text-cocoa/50">
            This is a mock call with placeholder video. No real camera or audio is used.
          </p>
        </Modal>
      )}
    </>
  )
}
