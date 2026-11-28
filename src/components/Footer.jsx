import { Link } from 'react-router-dom'
import Logo from './Logo'
import { PawIcon } from './Icons'

const columns = [
  {
    title: 'Shop',
    links: [
      { to: '/shop', label: 'All products' },
      { to: '/product', label: 'Woof Dost system' },
      { to: '/cart', label: 'Your cart' },
      { to: '/checkout', label: 'Checkout' },
    ],
  },
  {
    title: 'Explore',
    links: [
      { to: '/quiz', label: 'Plan My Dog’s Day' },
      { to: '/demo-lab', label: 'Demo Lab' },
      { to: '/order-lookup', label: 'Order lookup' },
      { to: '/product#faq', label: 'FAQ' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="mt-20 bg-teal-950 text-teal-100">
      <div className="container-x py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo light />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-teal-200/90">
              A smart feeding-station system that turns your dog’s daily meals into a gentle
              day-long treasure hunt — with rest, play and a little peace of mind for you.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-teal-900 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-teal-200">
              <PawIcon className="h-4 w-4 text-sun-300" />
              Concept store · 2026
            </div>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h2 className="font-display text-sm font-extrabold uppercase tracking-[0.18em] text-sun-300">
                {column.title}
              </h2>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm font-semibold text-teal-200/90 transition hover:text-sun-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-3xl border border-teal-800 bg-teal-900/70 p-6">
          <h2 className="font-display text-sm font-extrabold uppercase tracking-[0.18em] text-sun-300">
            Please note
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-teal-200/90">
            Woof Dost is a concept product. The shop demonstrates the experience. It does not
            diagnose illness or treat anxiety. Owners should consult a vet or trainer about health
            or behaviour concerns. Feeding plans should be confirmed with the dog’s vet, especially
            for dogs with medical or special dietary needs.
          </p>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-teal-800 pt-6 text-xs font-semibold text-teal-300/80 sm:flex-row sm:items-center">
          <p>© 2026 Woof Dost. Made with care for dogs and the people who love them.</p>
          <p>Prices shown in Indian rupees. This is a demonstration shop.</p>
        </div>
      </div>
    </footer>
  )
}
