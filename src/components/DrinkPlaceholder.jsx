import { Coffee } from 'lucide-react'

/**
 * Universal clean placeholder for any drink whose photo is missing (or fails
 * to load). Nothing is drawn — just a dark espresso panel with a subtle warm
 * gradient, a thin caramel-tinted border, a faint lucide Coffee icon, and the
 * item's name in caramel. Rendered UNDERNEATH the <img>, so it shows while the
 * real photo loads and remains if the file 404s (the img hides via onError).
 * Fills its container, so the grid stays perfectly even.
 */
export default function DrinkPlaceholder({ name }) {
  return (
    <div
      className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 border border-caramel/25 p-4"
      style={{
        background:
          'radial-gradient(120% 100% at 30% 15%, color-mix(in srgb, var(--color-caramel) 9%, var(--color-coffee-brown)) 0%, var(--color-coffee-brown) 55%, var(--color-mocha) 100%)',
      }}
      aria-hidden="true"
    >
      <Coffee className="h-8 w-8 text-cream/25" strokeWidth={1.4} />
      <span className="font-display text-center text-sm font-semibold leading-snug text-caramel/85">
        {name}
      </span>
    </div>
  )
}
