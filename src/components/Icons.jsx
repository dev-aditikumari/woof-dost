const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

function Svg({ children, className = 'h-5 w-5', filled = false, ...rest }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      {...(filled ? {} : stroke)}
      {...rest}
    >
      {children}
    </svg>
  )
}

export function PawIcon({ className, filled = true }) {
  return (
    <Svg className={className} filled={filled}>
      <ellipse cx="12" cy="15.2" rx="5.2" ry="4.3" fill="currentColor" />
      <ellipse cx="5.6" cy="10" rx="2.1" ry="2.8" fill="currentColor" transform="rotate(-22 5.6 10)" />
      <ellipse cx="18.4" cy="10" rx="2.1" ry="2.8" fill="currentColor" transform="rotate(22 18.4 10)" />
      <ellipse cx="9.3" cy="6.4" rx="1.9" ry="2.6" fill="currentColor" transform="rotate(-8 9.3 6.4)" />
      <ellipse cx="14.7" cy="6.4" rx="1.9" ry="2.6" fill="currentColor" transform="rotate(8 14.7 6.4)" />
    </Svg>
  )
}

export function CartIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M3 4h2l2.4 10.2a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.6L21 8H6" />
      <circle cx="9.5" cy="20" r="1.2" />
      <circle cx="17.5" cy="20" r="1.2" />
    </Svg>
  )
}

export function MenuIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </Svg>
  )
}

export function CloseIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M6 6l12 12M18 6L6 18" />
    </Svg>
  )
}

export function ArrowRightIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </Svg>
  )
}

export function CheckIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M4.5 12.5l5 5L20 7" />
    </Svg>
  )
}

export function XIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M6 6l12 12M18 6L6 18" />
    </Svg>
  )
}

export function PlusIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M12 5v14M5 12h14" />
    </Svg>
  )
}

export function MinusIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M5 12h14" />
    </Svg>
  )
}

export function StarIcon({ className }) {
  return (
    <Svg className={className} filled>
      <path
        d="M12 3.6l2.5 5.1 5.6.8-4 3.9.9 5.6-5-2.6-5 2.6.9-5.6-4-3.9 5.6-.8z"
        fill="currentColor"
      />
    </Svg>
  )
}

export function ClockIcon({ className }) {
  return (
    <Svg className={className}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </Svg>
  )
}

export function BellIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M6 10a6 6 0 0 1 12 0c0 4 1.5 5.5 1.5 5.5h-15S6 14 6 10z" />
      <path d="M10 19a2 2 0 0 0 4 0" />
    </Svg>
  )
}

export function HomeIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M4 10.5L12 4l8 6.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z" />
    </Svg>
  )
}

export function SparklesIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M12 3.5l1.6 4.4 4.4 1.6-4.4 1.6L12 15.5l-1.6-4.4L6 9.5l4.4-1.6z" />
      <path d="M18.5 15l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" />
    </Svg>
  )
}

export function ShieldIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M12 3.5l7 2.6v5.4c0 4.4-3 7.3-7 9-4-1.7-7-4.6-7-9V6.1z" />
      <path d="M9 12l2 2 4-4" />
    </Svg>
  )
}

export function GameIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M7.5 8h9a4.5 4.5 0 0 1 4.4 3.6l.6 3a3 3 0 0 1-5.2 2.5L15 15H9l-1.3 2.1A3 3 0 0 1 2.5 14.6l.6-3A4.5 4.5 0 0 1 7.5 8z" />
      <path d="M7 11v2M6 12h2M16.5 11.5h.01M18.5 13h.01" />
    </Svg>
  )
}

export function SoundIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M4 9.5h3l4-3v11l-4-3H4z" />
      <path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" />
    </Svg>
  )
}

export function LightIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M9.5 17h5M10 20h4" />
      <path d="M12 3.5a6 6 0 0 1 3.5 10.8V17h-7v-2.7A6 6 0 0 1 12 3.5z" />
    </Svg>
  )
}

export function ScentIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M8 18c0-2 2-2.5 2-4.5S8 11 8 9a3 3 0 0 1 6 0c0 2-2 2.5-2 4.5S14 16 14 18" />
      <path d="M5.5 20.5h13" />
    </Svg>
  )
}

export function BoxIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M4 8.5L12 4l8 4.5v7L12 20l-8-4.5z" />
      <path d="M4 8.5l8 4.5 8-4.5M12 13v7" />
    </Svg>
  )
}

export function CameraIcon({ className }) {
  return (
    <Svg className={className}>
      <rect x="3" y="7" width="13" height="10" rx="2.5" />
      <path d="M16 10.5l5-2.5v8l-5-2.5" />
    </Svg>
  )
}

export function MicIcon({ className }) {
  return (
    <Svg className={className}>
      <rect x="9" y="3.5" width="6" height="10" rx="3" />
      <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M9 21h6" />
    </Svg>
  )
}

export function MicOffIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M9 9v2a3 3 0 0 0 4.5 2.6M15 10.5V6.5a3 3 0 0 0-5.6-1.5M5.5 11a6.5 6.5 0 0 0 9.8 5.7M18.5 11a6.5 6.5 0 0 1-.7 2.9M12 17.5V21M9 21h6M4 4l16 16" />
    </Svg>
  )
}

export function PhoneOffIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M6.5 5.5c1.5-1.5 4-1 5.2.7l.8 1.1c.5.7.4 1.7-.2 2.3l-.7.7c.8 1.5 2 2.7 3.5 3.5l.7-.7c.6-.6 1.6-.7 2.3-.2l1.1.8c1.7 1.2 2.2 3.7.7 5.2l-.9.9c-1.3 1.3-3.3 1.6-5 .8A21.8 21.8 0 0 1 4.8 9.3c-.8-1.7-.5-3.7.8-5z" />
      <path d="M4 4l16 16" />
    </Svg>
  )
}

export function PlayIcon({ className }) {
  return (
    <Svg className={className} filled>
      <path d="M8 5.5l10 6.5-10 6.5z" fill="currentColor" />
    </Svg>
  )
}

export function SearchIcon({ className }) {
  return (
    <Svg className={className}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16 16l4.5 4.5" />
    </Svg>
  )
}

export function TrashIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M4 7h16M9 7V5h6v2M6.5 7l.8 12h9.4l.8-12M10 11v5M14 11v5" />
    </Svg>
  )
}

export function MailIcon({ className }) {
  return (
    <Svg className={className}>
      <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
      <path d="M4 7l8 6 8-6" />
    </Svg>
  )
}
