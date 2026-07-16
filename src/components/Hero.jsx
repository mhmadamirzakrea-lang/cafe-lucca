import { useRef, useState } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from 'framer-motion'
import { Bean, Flame, Heart, Coffee, Leaf } from 'lucide-react'
import { businessConfig } from '../businessConfig'

const iconMap = { Bean, Flame, Heart, Coffee, Leaf }

// A single steam wisp — pure CSS animation (see .steam in index.css), with a
// per-wisp delay/offset passed in.
function Steam({ delay, x, scale = 1 }) {
  return (
    <span
      className="steam absolute bottom-0 block h-24 w-6 rounded-full bg-cream/60"
      style={{ left: `calc(50% + ${x}px)`, animationDelay: `${delay}s`, transform: `scale(${scale})` }}
      aria-hidden="true"
    />
  )
}

export default function Hero() {
  const { hero, decor } = businessConfig
  const sectionRef = useRef(null)

  // If the cup PNG is missing, hide it cleanly (halo + steam still frame the
  // space) — nothing is drawn in code.
  const [cupHidden, setCupHidden] = useState(false)

  // ── Scroll-driven parallax ────────────────────────────────────────────────
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const leafLeftScrollY = useTransform(scrollYProgress, [0, 1], [0, -70])
  const leafRightScrollY = useTransform(scrollYProgress, [0, 1], [0, -110])
  const beansScrollY = useTransform(scrollYProgress, [0, 1], [0, 90])
  const cupScrollY = useTransform(scrollYProgress, [0, 1], [0, 60])

  // ── Mouse-driven parallax (subtle) ────────────────────────────────────────
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const smx = useSpring(mx, { stiffness: 60, damping: 18 })
  const smy = useSpring(my, { stiffness: 60, damping: 18 })

  const handleMouse = (e) => {
    const rect = sectionRef.current?.getBoundingClientRect()
    if (!rect) return
    // -0.5 .. 0.5 range
    mx.set((e.clientX - rect.left) / rect.width - 0.5)
    my.set((e.clientY - rect.top) / rect.height - 0.5)
  }
  const resetMouse = () => {
    mx.set(0)
    my.set(0)
  }

  // Depth factors: leaves shift opposite directions for a layered feel.
  const leafLeftX = useTransform(smx, (v) => v * -34)
  const leafLeftMY = useTransform(smy, (v) => v * -22)
  const leafRightX = useTransform(smx, (v) => v * 44)
  const leafRightMY = useTransform(smy, (v) => v * 28)
  const cupMX = useTransform(smx, (v) => v * 18)
  const cupMY = useTransform(smy, (v) => v * 14)

  const headlineLines = hero.headline.split('\n')

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouse}
      onMouseLeave={resetMouse}
      // overflow-visible lets the coffee splash + beans BREAK OUT of the frame
      className="relative isolate overflow-visible bg-espresso pt-28 pb-20 sm:pt-32 md:pb-28"
    >
      {/* soft warm glows on the dark base */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(55% 55% at 72% 28%, color-mix(in srgb, var(--color-caramel) 22%, transparent), transparent 62%), radial-gradient(45% 45% at 8% 12%, color-mix(in srgb, var(--color-terracotta) 15%, transparent), transparent 70%)',
        }}
        aria-hidden="true"
      />

      {/* ── Parallax leaves — BEHIND the content, softly framing the corners.
           Varied rotation/size/blur per layer for organic depth. ─────────── */}
      <motion.img
        src={decor.leaf}
        alt=""
        aria-hidden="true"
        loading="lazy"
        onError={(e) => (e.currentTarget.style.display = 'none')}
        style={{ y: leafLeftScrollY, x: leafLeftX, translateY: leafLeftMY }}
        className="pointer-events-none absolute -left-24 -top-10 z-0 w-56 rotate-[125deg] opacity-40 blur-[1.5px] sm:w-72 md:-left-16"
      />
      <motion.img
        src={decor.leaf}
        alt=""
        aria-hidden="true"
        loading="lazy"
        onError={(e) => (e.currentTarget.style.display = 'none')}
        style={{ y: leafRightScrollY, x: leafRightX, translateY: leafRightMY }}
        className="pointer-events-none absolute -right-28 top-16 z-0 w-64 -rotate-[35deg] opacity-30 blur-[3px] sm:w-96"
      />
      {/* far-back leaf, bottom left — largest, most blurred */}
      <motion.img
        src={decor.leaf}
        alt=""
        aria-hidden="true"
        loading="lazy"
        onError={(e) => (e.currentTarget.style.display = 'none')}
        style={{ y: leafLeftScrollY }}
        className="pointer-events-none absolute -bottom-16 -left-32 z-0 hidden w-96 rotate-[15deg] opacity-25 blur-[4px] md:block"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 sm:px-8 md:grid-cols-2 md:gap-4">
        {/* ── Left: copy ─────────────────────────────────────────────────── */}
        <div className="relative z-30 text-center md:text-left">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="eyebrow-script text-caramel"
          >
            {hero.eyebrow}
          </motion.p>

          <h1 className="font-display mt-3 text-5xl font-semibold leading-[0.98] tracking-tight text-cream sm:text-6xl lg:text-7xl">
            {headlineLines.map((line, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className={`block ${i === headlineLines.length - 1 ? 'text-caramel' : ''}`}
              >
                {line}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mx-auto mt-6 max-w-md text-lg leading-relaxed text-cream-muted md:mx-0"
          >
            {hero.subhead}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="mt-9 flex flex-col items-center gap-3 sm:flex-row md:justify-start"
          >
            <a
              href={hero.primaryCta.href}
              className="w-full rounded-full bg-caramel px-8 py-3.5 text-center text-base font-semibold text-espresso shadow-btn transition-all hover:-translate-y-0.5 hover:bg-terracotta hover:text-cream sm:w-auto"
            >
              {hero.primaryCta.label}
            </a>
            <a
              href={hero.secondaryCta.href}
              className="w-full rounded-full border-2 border-cream/25 px-8 py-3.5 text-center text-base font-semibold text-cream transition-all hover:-translate-y-0.5 hover:border-caramel hover:text-caramel sm:w-auto"
            >
              {hero.secondaryCta.label}
            </a>
          </motion.div>

          {/* trust badges */}
          {hero.badges?.length > 0 && (
            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.75 }}
              className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-4 md:justify-start"
            >
              {hero.badges.map((badge) => {
                const Icon = iconMap[badge.icon] || Coffee
                return (
                  <li key={badge.label} className="flex items-center gap-2.5">
                    <span className="grid h-9 w-9 place-items-center rounded-full border border-caramel/50 text-caramel">
                      <Icon className="h-4 w-4" strokeWidth={1.8} />
                    </span>
                    <span className="text-sm font-medium text-cream-muted">{badge.label}</span>
                  </li>
                )
              })}
            </motion.ul>
          )}
        </div>

        {/* ── Right: breaking-frame cup + steam ──────────────────────────── */}
        <div className="relative z-10 flex justify-center md:justify-end">
          {/* container is intentionally short; the cup image scales beyond it */}
          <div className="relative h-[360px] w-[300px] sm:h-[440px] sm:w-[380px] md:h-[480px]">
            {/* warm halo plate behind the cup */}
            <div
              className="absolute left-1/2 top-1/2 -z-10 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-96 sm:w-96"
              style={{
                background:
                  'radial-gradient(circle, color-mix(in srgb, var(--color-caramel) 30%, transparent), color-mix(in srgb, var(--color-terracotta) 16%, transparent) 45%, transparent 70%)',
              }}
              aria-hidden="true"
            />

            {/* steam wisps */}
            <div className="absolute left-1/2 top-4 h-24 w-40 -translate-x-1/2 sm:top-2">
              <Steam delay={0} x={-26} scale={0.9} />
              <Steam delay={1.4} x={0} scale={1.15} />
              <Steam delay={2.6} x={26} scale={0.85} />
            </div>

            {/* the cup: floats gently, drifts with scroll + mouse, and OVERFLOWS
                its container upward/outward to break the hero frame */}
            {!cupHidden && (
              <motion.img
                src={hero.cupImage}
                onError={() => setCupHidden(true)}
                alt={hero.cupAlt}
                style={{ y: cupScrollY, x: cupMX, translateY: cupMY }}
                className="absolute left-1/2 bottom-0 w-[135%] max-w-none -translate-x-1/2 drop-shadow-cup sm:w-[152%]"
                animate={{ translateY: [0, -14, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              />
            )}
          </div>
        </div>
      </div>

      {/* ── Scattered beans breaking the bottom divider ──────────────────── */}
      <motion.img
        src={decor.beans}
        alt=""
        aria-hidden="true"
        loading="lazy"
        onError={(e) => (e.currentTarget.style.display = 'none')}
        style={{ y: beansScrollY }}
        className="pointer-events-none absolute -bottom-12 left-1/2 z-20 w-[260px] -translate-x-1/2 opacity-85 drop-shadow-xl sm:w-[380px] md:left-[38%]"
      />
    </section>
  )
}
