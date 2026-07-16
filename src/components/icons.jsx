// Inline, dependency-free line icons. `stroke="currentColor"` so they inherit
// text color and stay crisp at any size. Used by the features strip, buttons,
// and footer.

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export function TruckIcon({ className = 'w-7 h-7' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" {...base} aria-hidden="true">
      <path d="M3 6h10v9H3z" />
      <path d="M13 9h4l3 3v3h-7" />
      <circle cx="7" cy="18" r="1.6" />
      <circle cx="17" cy="18" r="1.6" />
    </svg>
  )
}

export function BoltIcon({ className = 'w-7 h-7' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" {...base} aria-hidden="true">
      <path d="M13 3 4 14h6l-1 7 9-11h-6z" />
    </svg>
  )
}

export function ShieldIcon({ className = 'w-7 h-7' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" {...base} aria-hidden="true">
      <path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}

export function GiftIcon({ className = 'w-7 h-7' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" {...base} aria-hidden="true">
      <path d="M4 12h16v8H4z" />
      <path d="M4 8h16v4H4zM12 8v12" />
      <path d="M12 8C10 8 7 8 7 5.5S10 4 12 8c2-4 5-3.5 5-1S14 8 12 8Z" />
    </svg>
  )
}

export function CheckIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" {...base} aria-hidden="true">
      <path d="m5 12 5 5L20 6" />
    </svg>
  )
}

export function PlusIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" {...base} aria-hidden="true">
      <path d="M12 5v14M5 12h14" />
    </svg>
  )
}

export function ArrowLeftIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" {...base} aria-hidden="true">
      <path d="M15 6l-6 6 6 6" />
    </svg>
  )
}

export function ArrowRightIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" {...base} aria-hidden="true">
      <path d="M9 6l6 6-6 6" />
    </svg>
  )
}

export function ChevronDownIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" {...base} aria-hidden="true">
      <path d="M6 9l6 6 6-6" />
    </svg>
  )
}

// Map used by the features strip so config can reference icons by name string.
export const featureIcons = {
  delivery: TruckIcon,
  fast: BoltIcon,
  secure: ShieldIcon,
  loyalty: GiftIcon,
}
