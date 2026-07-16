import { useRef } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from 'framer-motion'
import { businessConfig } from '../businessConfig'

// A single steam wisp — pure CSS animation (see .steam in index.css), with a
// per-wisp delay/offset passed in.
function Steam({ delay, x, scale = 1 }) {
  return (
    <span
      className="steam absolute bottom-0 block h-24 w-6 rounded-full bg-white/70"
      style={{ left: `calc(50% + ${x}px)`, animationDelay: `${delay}s`, transform: `scale(${scale})` }}
      aria-hidden="true"
    />
  )
}

export default function Hero() {
  const { hero, decor } = businessConfig
  const sectionRef = useRef(null)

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
      className="relative isolate overflow-visible pt-28 pb-20 sm:pt-32 md:pb-28"
    >
      {/* soft sunlit glow behind everything */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(60% 55% at 72% 30%, color-mix(in srgb, var(--color-caramel) 24%, transparent), transparent 60%), radial-gradient(50% 50% at 10% 10%, color-mix(in srgb, var(--color-cream-card) 70%, transparent), transparent 70%)',
        }}
        aria-hidden="true"
      />

      {/* ── Parallax leaf — top left ─────────────────────────────────────── */}
      <motion.img
        src={decor.leaf}
        alt=""
        aria-hidden="true"
        loading="lazy"
        style={{ y: leafLeftScrollY, x: leafLeftX, translateY: leafLeftMY }}
        className="pointer-events-none absolute -left-16 -top-6 z-20 w-40 rotate-[18deg] opacity-90 blur-[1px] drop-shadow-xl sm:w-56 md:-left-10"
      />
      {/* ── Parallax leaf — top right (deeper, softer) ───────────────────── */}
      <motion.img
        src={decor.leaf}
        alt=""
        aria-hidden="true"
        loading="lazy"
        style={{ y: leafRightScrollY, x: leafRightX, translateY: leafRightMY }}
        className="pointer-events-none absolute -right-20 top-24 z-0 w-52 -rotate-[150deg] opacity-70 blur-[2px] sm:w-72"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 sm:px-8 md:grid-cols-2 md:gap-4">
        {/* ── Left: copy ─────────────────────────────────────────────────── */}
        <div className="relative z-30 text-center md:text-left">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="eyebrow text-terracotta"
          >
            {hero.eyebrow}
          </motion.p>

          <h1 className="font-display mt-4 text-5xl font-semibold leading-[0.98] tracking-tight text-ink sm:text-6xl lg:text-7xl">
            {headlineLines.map((line, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                {line}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mx-auto mt-6 max-w-md text-lg leading-relaxed text-ink/70 md:mx-0"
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
              className="w-full rounded-full border-2 border-ink/25 px-8 py-3.5 text-center text-base font-semibold text-ink transition-all hover:-translate-y-0.5 hover:border-ink/50 hover:bg-ink/5 sm:w-auto"
            >
              {hero.secondaryCta.label}
            </a>
          </motion.div>

          {hero.stat && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.75 }}
              className="mt-8 flex items-center justify-center gap-3 md:justify-start"
            >
              <span className="font-display text-2xl font-semibold text-terracotta">
                {hero.stat.value}
              </span>
              <span className="text-sm text-ink/60">{hero.stat.label}</span>
            </motion.div>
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
                  'radial-gradient(circle, color-mix(in srgb, var(--color-terracotta) 26%, transparent), color-mix(in srgb, var(--color-caramel) 14%, transparent) 45%, transparent 70%)',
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
            <motion.img
              src={hero.cupImage}
              alt={hero.cupAlt}
              style={{ y: cupScrollY, x: cupMX, translateY: cupMY }}
              className="absolute left-1/2 bottom-0 w-[132%] max-w-none -translate-x-1/2 drop-shadow-cup"
              animate={{ translateY: [0, -14, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
        </div>
      </div>

      {/* ── Scattered beans breaking the bottom divider ──────────────────── */}
      <motion.img
        src={decor.beans}
        alt=""
        aria-hidden="true"
        loading="lazy"
        style={{ y: beansScrollY }}
        className="pointer-events-none absolute -bottom-10 left-1/2 z-20 w-[340px] -translate-x-1/2 opacity-95 drop-shadow-xl sm:w-[520px] md:left-[38%]"
      />
    </section>
  )
}
