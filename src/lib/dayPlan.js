import { getProduct } from '../data/products'

export const PLAN_STORAGE_KEY = 'woofdost-day-plan'
export const WATCHLIST_STORAGE_KEY = 'woofdost-watchlist'
export const VOICE_STORAGE_KEY = 'woofdost-voice'

export const MIN_REST_OPTIONS = [20, 30, 45]

export const QUIZ_OPTIONS = {
  size: [
    { value: 'small', label: 'Small', hint: 'Up to 10 kg' },
    { value: 'medium', label: 'Medium', hint: '10–25 kg' },
    { value: 'large', label: 'Large', hint: '25 kg+' },
  ],
  age: [
    { value: 'puppy', label: 'Puppy', hint: 'Under 1 year' },
    { value: 'adult', label: 'Adult', hint: '1–7 years' },
    { value: 'senior', label: 'Senior', hint: '8 years+' },
  ],
  energy: [
    { value: 'calm', label: 'Calm', hint: 'Gentle play' },
    { value: 'balanced', label: 'Balanced', hint: 'Up for a sniff' },
    { value: 'zoomy', label: 'Zoomies', hint: 'Needs a challenge' },
  ],
  chew: [
    { value: 'gentle', label: 'Gentle', hint: 'Soft mouth' },
    { value: 'steady', label: 'Steady', hint: 'Average chewer' },
    { value: 'power', label: 'Power', hint: 'Destroys toys' },
  ],
  home: [
    { value: 'small', label: 'Small flat', hint: '1–2 rooms' },
    { value: 'medium', label: 'Medium home', hint: '3–4 rooms' },
    { value: 'large', label: 'Large home', hint: '5+ rooms' },
  ],
  owners: [
    { value: 'one', label: 'Just me', hint: 'One owner' },
    { value: 'two', label: 'Two of us', hint: 'Two owners' },
    { value: 'many', label: 'Three or more', hint: 'A busy home' },
  ],
}

export const DEFAULT_ANSWERS = {
  dogName: 'Bruno',
  size: 'medium',
  age: 'adult',
  energy: 'balanced',
  chew: 'steady',
  home: 'medium',
  owners: 'two',
  leave: '09:00',
  return: '18:30',
  rest: 30,
}

export const DEFAULT_WATCHLIST = [
  'Not eating at a station',
  'Barking for more than 5 minutes',
  'Pacing or scratching at the door',
  'Unusual stillness',
  'Going near a restricted area',
]

const EASY_GAMES = ['Chime Chase', 'Lid Lift', 'Sniff Scatter', 'Chew Block']
const MEDIUM_GAMES = ['Spin and Seek', 'Slide Tray', 'Nose-Poke Pad', 'Pull-Rope']
const HARD_GAMES = ['Treasure Trail', 'Double Lock']

const HOME_PLACES = {
  small: ['Kitchen', 'Hallway', 'Living room', 'Bedroom'],
  medium: ['Kitchen', 'Hallway', 'Living room', 'Balcony', 'Bedroom'],
  large: ['Kitchen', 'Hallway', 'Living room', 'Study', 'Balcony', 'Bedroom'],
}

function isOption(group, value) {
  return QUIZ_OPTIONS[group].some((option) => option.value === value)
}

export function optionLabel(group, value) {
  return QUIZ_OPTIONS[group]?.find((option) => option.value === value)?.label || ''
}

export function timeToMinutes(value) {
  if (typeof value !== 'string' || !/^([01]\d|2[0-3]):[0-5]\d$/.test(value)) return null
  const [hours, minutes] = value.split(':').map(Number)
  return hours * 60 + minutes
}

export function minutesToTime(minutes) {
  const normalized = ((Math.round(minutes) % 1440) + 1440) % 1440
  const hours = Math.floor(normalized / 60)
  const mins = normalized % 60
  return `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}`
}

export function formatClock(minutes) {
  if (!Number.isFinite(minutes)) return ''
  const normalized = ((Math.round(minutes) % 1440) + 1440) % 1440
  const hours24 = Math.floor(normalized / 60)
  const mins = normalized % 60
  const suffix = hours24 >= 12 ? 'PM' : 'AM'
  const hours12 = hours24 % 12 || 12
  return `${hours12}:${String(mins).padStart(2, '0')} ${suffix}`
}

export function formatRange(start, end) {
  return `${formatClock(start)} – ${formatClock(end)}`
}

export function formatDuration(minutes) {
  if (!Number.isFinite(minutes) || minutes < 0) return ''
  const hours = Math.floor(minutes / 60)
  const mins = Math.round(minutes % 60)
  if (hours && mins) return `${hours}h ${mins}m`
  if (hours) return `${hours}h`
  return `${mins}m`
}

export function chooseFeedCount(durationMin, rest) {
  if (!Number.isFinite(durationMin) || !Number.isFinite(rest)) return 0
  const maxFeeds = Math.floor((durationMin - 40) / (rest + 45)) + 1
  if (maxFeeds < 3) return 0
  const desired = durationMin >= 480 ? 5 : durationMin >= 360 ? 4 : 3
  return Math.max(3, Math.min(5, desired, maxFeeds))
}

export function validateQuiz(answers) {
  const errors = {}
  const dogName = typeof answers.dogName === 'string' ? answers.dogName.trim() : ''

  if (!dogName) errors.dogName = 'Tell us your dog’s name.'
  else if (dogName.length > 24) errors.dogName = 'Please keep the name to 24 characters.'

  for (const group of ['size', 'age', 'energy', 'chew', 'home', 'owners']) {
    if (!isOption(group, answers[group])) errors[group] = 'Choose an option.'
  }

  const leaveMin = timeToMinutes(answers.leave)
  const returnMin = timeToMinutes(answers.return)
  const rest = Number(answers.rest)

  if (leaveMin == null) errors.leave = 'Choose a leave time.'
  if (returnMin == null) errors.return = 'Choose a return time.'
  if (!MIN_REST_OPTIONS.includes(rest)) errors.rest = 'Choose a rest length.'

  if (leaveMin != null && returnMin != null) {
    if (returnMin <= leaveMin) {
      errors.return = 'The return time must be after the leave time.'
    } else {
      const duration = returnMin - leaveMin
      if (duration < 180) {
        errors.return = 'Please allow at least 3 hours away.'
      } else if (!errors.rest && !chooseFeedCount(duration, rest)) {
        errors.return =
          'That window is too short for 3 feeds with this rest. Try a shorter rest or a longer window.'
      }
    }
  }

  return { valid: Object.keys(errors).length === 0, errors }
}

function hashString(value) {
  let hash = 2166136261
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index)
    hash = Math.imul(hash, 16777619)
  }
  return hash >>> 0
}

function mulberry32(seed) {
  let value = seed
  return function random() {
    value |= 0
    value = (value + 0x6d2b79f5) | 0
    let next = Math.imul(value ^ (value >>> 15), 1 | value)
    next = (next + Math.imul(next ^ (next >>> 7), 61 | next)) ^ next
    return ((next ^ (next >>> 14)) >>> 0) / 4294967296
  }
}

function shuffled(list, random) {
  const result = [...list]
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1))
    ;[result[index], result[swapIndex]] = [result[swapIndex], result[index]]
  }
  return result
}

function allowedGames(answers) {
  if (answers.age === 'puppy' || answers.age === 'senior') return [...EASY_GAMES]

  const pool = [...EASY_GAMES, ...MEDIUM_GAMES]
  if (answers.energy === 'zoomy' || answers.chew === 'power') pool.push(...HARD_GAMES)
  if (answers.chew === 'power' && !pool.includes('Chew Block')) pool.push('Chew Block')
  return pool
}

function buildGameSequence(answers, count, seed) {
  const pool = allowedGames(answers)
  const random = mulberry32(hashString(seed))
  const games = shuffled(pool, random)
  const sequence = []
  let cursor = 0

  while (sequence.length < count) {
    let game = games[cursor % games.length]
    if (sequence.length > 0 && game === sequence[sequence.length - 1]) {
      for (let offset = 1; offset < games.length; offset += 1) {
        const candidate = games[(cursor + offset) % games.length]
        if (candidate !== sequence[sequence.length - 1]) {
          game = candidate
          cursor += offset
          break
        }
      }
    }
    sequence.push(game)
    cursor += 1
  }

  if (sequence.length > 1 && sequence[sequence.length - 2] !== 'Chime Chase') {
    sequence[sequence.length - 1] = 'Chime Chase'
  }

  if (!sequence.includes('Sniff Scatter')) {
    sequence[sequence.length > 1 ? 1 : 0] = 'Sniff Scatter'
  }

  return sequence
}

function buildPlaces(feeds, homeSize) {
  const pool = HOME_PLACES[homeSize] || HOME_PLACES.medium
  const places = []
  for (let index = 0; index < feeds - 1; index += 1) {
    places.push(pool[index % pool.length])
  }
  places.push('Near the door')
  return places
}

function bundleTotal(items) {
  return items.reduce((total, item) => {
    const product = getProduct(item.id)
    return total + (product ? product.price * item.qty : 0)
  }, 0)
}

function makeBundle(feeds) {
  if (feeds >= 5) {
    const items = [{ id: 'full', qty: 1 }]
    return {
      id: 'full',
      title: 'Woof Dost Full',
      reason:
        'Five feeds need five stations, so the Full system keeps every room in the route — and the sniff tray is already included.',
      items,
      total: bundleTotal(items),
    }
  }

  if (feeds === 4) {
    const items = [
      { id: 'starter', qty: 1 },
      { id: 'extra-station', qty: 1 },
      { id: 'sniff-tray', qty: 1 },
    ]
    return {
      id: 'starter-plus-station',
      title: 'Starter + one extra station',
      reason:
        'Four feeds need four stations. The Starter kit plus one Extra PawStation covers the route, and the sniff tray adds a foraging favourite.',
      items,
      total: bundleTotal(items),
    }
  }

  const items = [
    { id: 'starter', qty: 1 },
    { id: 'sniff-tray', qty: 1 },
  ]
  return {
    id: 'starter-sniff',
    title: 'Starter + Sniff Scatter Tray',
    reason:
      'Three feeds fit the Starter kit. The sniff tray adds a low-effort foraging game for calmer days.',
    items,
    total: bundleTotal(items),
  }
}

export function buildDayPlan(answers, options = {}) {
  const { valid, errors } = validateQuiz(answers)
  if (!valid) return { errors }

  const dogName = answers.dogName.trim()
  const leaveMin = timeToMinutes(answers.leave)
  const returnMin = timeToMinutes(answers.return)
  const minRest = Number(answers.rest)
  const durationMin = returnMin - leaveMin
  const feeds = chooseFeedCount(durationMin, minRest)
  const firstFeed = leaveMin + 15
  const lastFeed = returnMin - 20
  const interval = feeds > 1 ? (lastFeed - firstFeed) / (feeds - 1) : 0

  const rawStarts = Array.from({ length: feeds }, (_, index) =>
    Math.round(firstFeed + interval * index),
  )
  const roundedStarts = rawStarts.map((start) => Math.round(start / 5) * 5)
  const roundedSafe =
    roundedStarts[0] >= leaveMin + 10 &&
    roundedStarts[roundedStarts.length - 1] <= returnMin - 10 &&
    roundedStarts.every(
      (start, index) => index === 0 || start - roundedStarts[index - 1] >= minRest + 45,
    )
  const feedStarts = roundedSafe ? roundedStarts : rawStarts

  for (let index = 1; index < feedStarts.length; index += 1) {
    const minimumStart = feedStarts[index - 1] + minRest + 45
    if (feedStarts[index] < minimumStart) feedStarts[index] = minimumStart
  }

  const seed =
    options.seed ||
    [
      new Date().toDateString(),
      dogName,
      answers.size,
      answers.age,
      answers.energy,
      answers.chew,
      answers.home,
      answers.leave,
      answers.return,
      minRest,
    ].join('|')

  const games = buildGameSequence(answers, feeds, seed)
  const places = buildPlaces(feeds, answers.home)
  const blocks = []

  feedStarts.forEach((start, index) => {
    const game = games[index]
    const end = start + 30
    const isLast = index === feeds - 1

    blocks.push({
      id: `feed-${index + 1}`,
      type: 'feed',
      index: index + 1,
      startMin: start,
      endMin: end,
      time: formatClock(start),
      range: formatRange(start, end),
      title: isLast ? `Feed ${index + 1} · Welcome home` : `Feed ${index + 1} · ${game}`,
      place: places[index],
      game,
      cue: 'Chime + blue light + scent',
      rest: false,
    })

    if (!isLast) {
      const restStart = end
      const restEnd = feedStarts[index + 1] - 15
      blocks.push({
        id: `rest-${index + 1}`,
        type: 'rest',
        startMin: restStart,
        endMin: restEnd,
        time: formatRange(restStart, restEnd),
        range: formatRange(restStart, restEnd),
        title: 'Rest',
        place:
          index === 1
            ? 'All stations locked · calming sound optional'
            : 'All stations locked',
        game: 'Quiet time',
        cue: 'Quiet time',
        rest: true,
        minutes: restEnd - restStart,
      })
    }
  })

  return {
    version: 1,
    createdAt: new Date().toISOString(),
    dogName,
    answers: { ...answers, dogName, rest: minRest },
    leaveMin,
    returnMin,
    leaveTime: minutesToTime(leaveMin),
    returnTime: minutesToTime(returnMin),
    durationMin,
    durationLabel: formatDuration(durationMin),
    feeds,
    minRest,
    blocks,
    bundle: makeBundle(feeds),
    profile: [
      optionLabel('size', answers.size),
      optionLabel('age', answers.age),
      optionLabel('energy', answers.energy),
    ]
      .filter(Boolean)
      .join(' · '),
  }
}

export function getPlanMoment(blocks, minute) {
  const active = blocks.find((block) => minute >= block.startMin && minute < block.endMin) || null
  const next = blocks.find((block) => block.startMin > minute) || null
  return { active, next }
}

export function saveDayPlan(plan) {
  try {
    localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(plan))
    return true
  } catch {
    return false
  }
}

export function readDayPlan() {
  try {
    const raw = localStorage.getItem(PLAN_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return null
    if (typeof parsed.dogName !== 'string' || !Array.isArray(parsed.blocks)) return null
    if (!parsed.blocks.length || !Number.isFinite(parsed.leaveMin) || !Number.isFinite(parsed.returnMin)) {
      return null
    }
    return parsed
  } catch {
    return null
  }
}

let samplePlan = null

export function getSamplePlan() {
  if (!samplePlan) samplePlan = buildDayPlan(DEFAULT_ANSWERS, { seed: 'woof-dost-sample-v1' })
  return samplePlan
}

export function readWatchlist() {
  try {
    const raw = localStorage.getItem(WATCHLIST_STORAGE_KEY)
    if (!raw) return [...DEFAULT_WATCHLIST]
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return [...DEFAULT_WATCHLIST]
    return parsed
      .filter((item) => typeof item === 'string')
      .map((item) => item.trim())
      .filter(Boolean)
      .slice(0, 10)
  } catch {
    return [...DEFAULT_WATCHLIST]
  }
}

export function saveWatchlist(items) {
  try {
    localStorage.setItem(WATCHLIST_STORAGE_KEY, JSON.stringify(items))
  } catch {
    // Storage may be unavailable; the watch-list still works for this visit.
  }
}

export function readVoiceEnabled() {
  try {
    return localStorage.getItem(VOICE_STORAGE_KEY) === 'on'
  } catch {
    return false
  }
}

export function saveVoiceEnabled(enabled) {
  try {
    localStorage.setItem(VOICE_STORAGE_KEY, enabled ? 'on' : 'off')
  } catch {
    // Storage may be unavailable; the setting still works for this visit.
  }
}
