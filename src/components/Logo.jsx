import { Link } from 'react-router-dom'
import { PawIcon } from './Icons'

export default function Logo({ light = false, compact = false }) {
  return (
    <Link
      to="/"
      className="group inline-flex items-center gap-3 rounded-2xl"
      aria-label="Woof Dost home"
    >
      <span
        className={`grid h-11 w-11 place-items-center rounded-2xl shadow-card transition group-hover:-rotate-6 ${
          light ? 'bg-sun-300 text-teal-900' : 'bg-teal-600 text-sun-300'
        }`}
      >
        <PawIcon className="h-7 w-7" />
      </span>
      {!compact && (
        <span className="leading-tight">
          <span
            className={`block font-display text-xl font-extrabold tracking-tight ${
              light ? 'text-cream' : 'text-teal-900'
            }`}
          >
            Woof Dost
          </span>
          <span
            className={`block text-[0.68rem] font-bold uppercase tracking-[0.2em] ${
              light ? 'text-teal-200' : 'text-teal-600'
            }`}
          >
            happy while away
          </span>
        </span>
      )}
    </Link>
  )
}
