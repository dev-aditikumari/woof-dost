import { useState } from 'react'
import { PawIcon } from './Icons'

export default function SmartImage({
  src,
  alt = '',
  className = '',
  imgClassName = '',
  label = 'Woof Dost',
  eager = false,
}) {
  const [failed, setFailed] = useState(!src)

  return (
    <div className={`relative overflow-hidden bg-teal-50 ${className}`}>
      {!failed && src ? (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt || label}
          className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-teal-100 via-cream to-sun-100 p-4 text-center"
        >
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/80 text-teal-600 shadow-sm">
            <PawIcon className="h-7 w-7" />
          </span>
          <span className="max-w-[14rem] text-xs font-bold uppercase tracking-[0.14em] text-teal-700/70">
            {label}
          </span>
        </div>
      )}
    </div>
  )
}
