// Infinite horizontal marquee of coffee words in a large serif, separated by a
// caramel dot. Two identical copies scroll as one seamless loop (see
// .marquee-track in index.css); hovering pauses it. Semi-transparent cream so
// it reads as a design element, not a headline.
export default function CoffeeMarquee({ words = [] }) {
  if (!words.length) return null

  const Sequence = () => (
    <span className="flex shrink-0 items-center" aria-hidden="true">
      {words.map((word, i) => (
        <span key={i} className="flex items-center">
          <span className="font-display px-6 text-4xl font-medium tracking-tight text-cream/15 sm:px-8 sm:text-5xl md:text-6xl">
            {word}
          </span>
          <span className="text-2xl text-caramel/60 sm:text-3xl" aria-hidden="true">
            ·
          </span>
        </span>
      ))}
    </span>
  )

  return (
    <div
      className="marquee relative w-full select-none overflow-hidden py-2"
      role="marquee"
      aria-label={words.join(', ')}
    >
      <div className="marquee-track">
        <Sequence />
        <Sequence />
      </div>
      {/* edge fades so words melt into the dark background at both ends */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-espresso to-transparent sm:w-40"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-espresso to-transparent sm:w-40"
        aria-hidden="true"
      />
    </div>
  )
}
