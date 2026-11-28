export const categories = [
  'All',
  'Bundles',
  'Stations & Hub',
  'Puzzles & Trays',
  'Camera',
]

export const products = [
  {
    id: 'starter',
    name: 'Woof Dost Starter',
    slug: 'woof-dost-starter',
    price: 12999,
    category: 'Bundles',
    badge: 'Start here',
    tagline: 'A gentle introduction to the day-long treasure hunt.',
    description:
      '1 PawHub + 3 PawStations + 3 starter modules. Perfect for a smaller home and a dog who is new to puzzle feeding.',
    image: '/images/station.jpg',
    highlights: ['1 PawHub', '3 PawStations', '3 starter modules'],
  },
  {
    id: 'full',
    name: 'Woof Dost Full',
    slug: 'woof-dost-full',
    price: 18999,
    category: 'Bundles',
    badge: 'Most loved',
    tagline: 'The complete system for a full, happy working day.',
    description:
      '1 PawHub + 5 PawStations + 5 modules. Five rooms, five little challenges, and rest protected in between.',
    image: '/images/exploded.jpg',
    highlights: ['1 PawHub', '5 PawStations', '5 puzzle modules'],
  },
  {
    id: 'extra-station',
    name: 'Extra PawStation',
    slug: 'extra-pawstation',
    price: 2499,
    category: 'Stations & Hub',
    badge: null,
    tagline: 'Add another room to the route.',
    description:
      'One chew-proof feeding box with a servo-locked lid, LED ring, chime and scent chamber. Pairs with any PawHub.',
    image: '/images/station.jpg',
    highlights: ['Servo-locked lid', 'Blue / yellow LED ring', 'USB-C rechargeable'],
  },
  {
    id: 'module-pack',
    name: 'Puzzle Module Pack',
    slug: 'puzzle-module-pack',
    price: 1299,
    category: 'Puzzles & Trays',
    badge: null,
    tagline: 'Five new ways to think about dinner.',
    description:
      '5 snap-in inserts across easy, medium and hard: lid-flip, slide tray, spin wheel, nose-poke pad and pull-rope.',
    image: '/images/modules.jpg',
    highlights: ['5 snap-in modules', 'Easy to hard', 'Swap in seconds'],
  },
  {
    id: 'sniff-tray',
    name: 'Sniff Scatter Tray',
    slug: 'sniff-scatter-tray',
    price: 699,
    category: 'Puzzles & Trays',
    badge: null,
    tagline: 'Let the nose do the happy work.',
    description:
      'A textured foraging tray that scatters food into little crevices, turning one meal into a satisfying sniff session.',
    image: '/images/sniff-tray.jpg',
    highlights: ['Textured surface', 'Food-grade material', 'Top-rack dishwasher safe'],
  },
  {
    id: 'chew-refills',
    name: 'Chew Block Refills',
    slug: 'chew-block-refills',
    price: 499,
    category: 'Puzzles & Trays',
    badge: null,
    tagline: 'Twenty minutes of calm, content chewing.',
    description:
      '6 refill inserts for the chew block game. Freeze them for a longer, cooler challenge on warm afternoons.',
    image: '/images/modules.jpg',
    highlights: ['6 refill inserts', 'Freezer friendly', 'Long-lasting'],
  },
  {
    id: 'camera-addon',
    name: 'PawHub Camera Add-on',
    slug: 'pawhub-camera-add-on',
    price: 2999,
    category: 'Camera',
    badge: null,
    tagline: 'Look in whenever you like.',
    description:
      'A plug-in camera module for the PawHub with two-way audio. Prefer your own camera? Woof Dost also works with ONVIF / RTSP cameras and a spare phone.',
    image: '/images/hub.jpg',
    highlights: ['Two-way audio', 'Works with the app', 'Optional, never required'],
  },
]

export function getProduct(id) {
  return products.find((product) => product.id === id)
}

export const gallery = [
  { src: '/images/station.jpg', alt: 'A PawStation feeding box with its lid open' },
  { src: '/images/exploded.jpg', alt: 'Exploded view of the PawHub and PawStation parts' },
  { src: '/images/modules.jpg', alt: 'Snap-in puzzle modules laid out together' },
  { src: '/images/sniff-tray.jpg', alt: 'A textured sniff scatter tray' },
  { src: '/images/hub.jpg', alt: 'The PawHub unit with camera and speaker' },
  { src: '/images/lifestyle.jpg', alt: 'A dog relaxing at home beside a PawStation' },
]

export const dayPlan = [
  { time: '9:15', title: 'Feed 1 · Puzzle', place: 'Kitchen', game: 'Lid Lift', rest: false },
  { time: '9:45 – 11:15', title: 'Rest', place: 'All stations locked', game: 'Quiet time', rest: true },
  { time: '11:30', title: 'Feed 2 · Sniff', place: 'Hallway', game: 'Sniff Scatter', rest: false },
  { time: '12:15 – 1:45', title: 'Rest', place: 'All stations locked', game: 'Quiet time', rest: true },
  { time: '2:00', title: 'Feed 3 · Chew', place: 'Living room', game: 'Chew Block', rest: false },
  { time: '2:45 – 4:15', title: 'Rest', place: 'Calming sound on', game: 'Quiet time', rest: true },
  { time: '4:30', title: 'Feed 4 · Chase', place: 'Balcony', game: 'Slide Tray', rest: false },
  { time: '5:15 – 6:00', title: 'Rest', place: 'All stations locked', game: 'Quiet time', rest: true },
  { time: '6:10', title: 'Feed 5 · Welcome home', place: 'Near the door', game: 'Chime Chase', rest: false },
]

export const games = [
  { name: 'Chime Chase', how: 'Follow the chime to the live station and eat from an open bowl.', difficulty: 'Easy' },
  { name: 'Lid Lift', how: 'Flip a lid with a nose or paw to reach the food.', difficulty: 'Easy' },
  { name: 'Spin and Seek', how: 'Spin a rotating wheel to line up the food.', difficulty: 'Medium' },
  { name: 'Slide Tray', how: 'Push a tray open with the nose.', difficulty: 'Medium' },
  { name: 'Nose-Poke Pad', how: 'Press a pad a set number of times; the lid then opens.', difficulty: 'Medium' },
  { name: 'Sniff Scatter', how: 'Sniff food out of a textured tray.', difficulty: 'Easy–Medium' },
  { name: 'Pull-Rope', how: 'Tug a rope to release the lid.', difficulty: 'Medium' },
  { name: 'Treasure Trail', how: 'Track a scent trail from bed to station.', difficulty: 'Medium–Hard' },
  { name: 'Double Lock', how: 'Solve two simple puzzles in the right order.', difficulty: 'Hard' },
  { name: 'Chew Block', how: 'Work through a frozen or sticky chew insert.', difficulty: 'Easy' },
]

export const safetyDos = [
  'Train with the owner at home first — our 3-day onboarding.',
  'Use dog-safe, food-grade, chew-resistant materials.',
  'Keep voice optional and safety-checked.',
  'Show behaviour alerts with calm, neutral wording.',
  'Tell the owner clearly when a station did not open or food was not eaten.',
  'Keep cords and chargers out of reach; batteries are sealed.',
  'Store video locally or encrypted, and let the owner delete it.',
  'Ask owners to confirm portion plans with their vet.',
  'Suggest vet or trainer help for signs of separation anxiety.',
]

export const safetyDonts = [
  "Don't enable Away mode before training is complete.",
  "Don't use small detachable parts a dog could swallow.",
  "Don't play voice at random times or on a loop.",
  "Don't claim to diagnose illness.",
  "Don't leave food in a failed station without telling the owner.",
  "Don't use loud sounds — chimes stay quiet and short.",
  "Don't keep recordings longer than needed.",
  "Don't apply plans to dogs on medical diets without vet approval.",
  "Don't present the product as a cure for anxiety.",
]

export const specs = [
  ['Hub', 'PawHub with Wi-Fi, speaker and optional camera'],
  ['Stations', '1 to 5 PawStations, USB-C rechargeable, sealed battery'],
  ['Connectivity', 'Wi-Fi and Bluetooth Low Energy'],
  ['Cues', 'Per-station chime, blue or yellow LED ring, scent chamber'],
  ['Sensors', 'Weight sensor and motion sensing'],
  ['Materials', 'Food-grade, chew-resistant, no small detachable parts'],
  ['Cameras', 'Built-in hub camera, ONVIF / RTSP camera, or a spare phone'],
  ['App', 'iOS and Android concept app with Day Plan and alerts'],
]

export const inTheBox = [
  '1 PawHub',
  '5 PawStations',
  '5 puzzle modules — lid-flip, slide tray, spin wheel, nose-poke pad, pull-rope',
  '1 Sniff Scatter tray',
  '6 Chew Block refills',
  'USB-C charging cable',
  'Quick-start and 3-day training guide',
]

export const faqs = [
  {
    q: 'Do I need all five stations?',
    a: 'No. Woof Dost works with three to five stations. The Full system includes five so the day can move through more rooms, but the Starter kit is a lovely place to begin.',
  },
  {
    q: 'How long does training take?',
    a: 'Three short days with you at home. Day one is in plain sight, day two moves stations around, and day three adds short absences. Away mode unlocks only after your dog reaches stations alone for three chimes in a row.',
  },
  {
    q: 'Does it work with the camera I already have?',
    a: 'Yes. Use the built-in PawHub camera, a Wi-Fi camera that supports ONVIF or RTSP, or a spare phone running the app in Camera mode. Two-way audio depends on the camera model.',
  },
  {
    q: 'What happens if my dog does not eat?',
    a: 'After 30 minutes the station relocks, the app logs it, and a gentle behaviour alert can be sent to you. Alerts are never diagnoses — just a nudge that something may be worth checking.',
  },
  {
    q: 'Can I use it for a dog on a special diet?',
    a: 'Please confirm any feeding plan with your vet first, especially for medical or special dietary needs. Woof Dost helps with timing and enrichment, not nutrition advice.',
  },
]
