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
import { useLang } from '../LanguageContext'
import CoffeeMarquee from './CoffeeMarquee'
import StatsRow from './StatsRow'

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
  const { decor } = businessConfig
  const { content } = useLang()
  const { hero } = content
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
  // (The cup itself stays perfectly still.)
  const leafLeftX = useTransform(smx, (v) => v * -34)
  const leafLeftMY = useTransform(smy, (v) => v * -22)
  const leafRightX = useTransform(smx, (v) => v * 44)
  const leafRightMY = useTransform(smy, (v) => v * 28)

  const headlineLines = hero.headline.split('\n')

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouse}
      onMouseLeave={resetMouse}
      // overflow-visible lets the coffee splash BREAK OUT of the frame.
      // Background flows espresso -> mocha so header, hero, and the About
      // section below read as ONE continuous warm-dark surface.
      className="relative isolate overflow-visible bg-gradient-to-b from-espresso to-mocha pt-28 pb-20 sm:pt-32 md:pb-28"
    >
      {/* single faint caramel ambience — same hue family as the rest of the page */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(55% 50% at 70% 32%, color-mix(in srgb, var(--color-caramel) 12%, transparent), transparent 65%)',
        }}
        aria-hidden="true"
      />

      {/* ── Parallax leaves — BEHIND the content (z-0, copy sits at z-30),
           clearly visible glossy leaves framing the corners. Varied
           rotation/size/blur per layer for organic depth. ─────────────────── */}
      <motion.img
        src={decor.leaf}
        alt=""
        aria-hidden="true"
        loading="lazy"
        onError={(e) => (e.currentTarget.style.display = 'none')}
        style={{ y: leafLeftScrollY, x: leafLeftX, translateY: leafLeftMY }}
        className="pointer-events-none absolute -left-24 -top-10 z-0 w-64 rotate-[125deg] opacity-65 blur-[0.5px] sm:w-80 md:-left-14"
      />
      <motion.img
        src={decor.leaf}
        alt=""
        aria-hidden="true"
        loading="lazy"
        onError={(e) => (e.currentTarget.style.display = 'none')}
        style={{ y: leafRightScrollY, x: leafRightX, translateY: leafRightMY }}
        className="pointer-events-none absolute -right-28 top-14 z-0 w-72 -rotate-[35deg] opacity-55 blur-[1.5px] sm:w-[26rem]"
      />
      {/* far-back leaf, bottom left — largest, softest */}
      <motion.img
        src={decor.leaf}
        alt=""
        aria-hidden="true"
        loading="lazy"
        onError={(e) => (e.currentTarget.style.display = 'none')}
        style={{ y: leafLeftScrollY }}
        className="pointer-events-none absolute -bottom-20 -left-32 z-0 hidden w-[26rem] rotate-[15deg] opacity-50 blur-[2.5px] md:block"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 sm:px-8 lg:grid-cols-2 lg:gap-4">
        {/* ── Left: copy ─────────────────────────────────────────────────── */}
        <div className="relative z-30 text-center lg:text-left">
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
            className="mx-auto mt-6 max-w-md text-lg leading-relaxed text-cream-muted lg:mx-0"
          >
            {hero.subhead}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start"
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
              className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-4 lg:justify-start"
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

        {/* ── Right: cup + steam. On mobile/tablet the cup is contained in a
             viewport-sized box (stays fully visible); on lg+ desktop it scales
             up and breaks past the frame. ─────────────────────────────────── */}
        <div className="relative z-10 mt-2 flex justify-center sm:mt-4 lg:mt-0 lg:justify-end">
          {/* box matches the cup's aspect ratio so the cutout always fits;
              on lg it becomes a fixed short box the cup can overflow from */}
          <div className="relative aspect-[1122/1402] w-[72vw] max-w-[280px] sm:max-w-[320px] lg:aspect-auto lg:h-[480px] lg:w-[380px] lg:max-w-none">
            {/* warm ambient light behind the cup — soft caramel radial that
                seats the cutout IN the scene (same hue family as the page) */}
            <div
              className="absolute left-1/2 top-1/2 -z-10 h-[115%] w-[115%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl lg:h-[26rem] lg:w-[26rem]"
              style={{
                background:
                  'radial-gradient(circle, color-mix(in srgb, var(--color-caramel) 26%, transparent), color-mix(in srgb, var(--color-caramel) 10%, transparent) 50%, transparent 72%)',
              }}
              aria-hidden="true"
            />

            {/* steam wisps */}
            <div className="absolute left-1/2 top-2 h-24 w-40 -translate-x-1/2">
              <Steam delay={0} x={-26} scale={0.9} />
              <Steam delay={1.4} x={0} scale={1.15} />
              <Steam delay={2.6} x={26} scale={0.85} />
            </div>

            {/* the cup: FULLY STATIC (no float/parallax). Bottom-anchored and
                horizontally centered; a feathered mask melts its lower/outer
                edges into the dark bg, and brightness-95 softens the white rim.
                w-[104%] keeps a hair of overflow on small screens; on lg it
                scales to 152% to break past the frame. */}
            {!cupHidden && (
              <img
                src={decor.heroCup}
                onError={() => setCupHidden(true)}
                alt={hero.cupAlt}
                className="absolute bottom-0 left-1/2 w-[104%] max-w-none -translate-x-1/2 drop-shadow-cup brightness-95 lg:w-[152%]"
                style={{
                  WebkitMaskImage:
                    'linear-gradient(to bottom, black 0%, black 78%, transparent 99%), linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
                  WebkitMaskComposite: 'source-in',
                  maskImage:
                    'linear-gradient(to bottom, black 0%, black 78%, transparent 99%), linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
                  maskComposite: 'intersect',
                }}
              />
            )}
          </div>
        </div>
      </div>

      {/* ── Lower area: infinite marquee + count-up stats fill the dead space
           and pull the eye down toward the menu ─────────────────────────── */}
      <div className="relative z-10 mt-16 sm:mt-20">
        <CoffeeMarquee words={hero.marquee} />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-14 max-w-5xl border-t border-cream/10 px-5 pt-12 sm:px-8"
        >
          <StatsRow stats={hero.stats} />
        </motion.div>
      </div>
    </section>
  )
}
