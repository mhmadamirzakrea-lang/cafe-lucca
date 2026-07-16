import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Leaf, Flame, Coffee, Heart, ArrowRight } from 'lucide-react'
import { businessConfig } from '../businessConfig'
import Reveal from './Reveal'

// Map lucide icon names (from config) to components. Add more as needed.
const iconMap = { Leaf, Flame, Coffee, Heart }

// Render the headline with the configured accent word in caramel.
function AccentTitle({ title, accentWord }) {
  if (!accentWord || !title.includes(accentWord)) {
    return <>{title}</>
  }
  const [before, after] = title.split(accentWord)
  return (
    <>
      {before}
      <span className="text-caramel">{accentWord}</span>
      {after}
    </>
  )
}

export default function About() {
  const { about, decor } = businessConfig
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const leafY = useTransform(scrollYProgress, [0, 1], [60, -60])

  return (
    <section
      id="about"
      ref={ref}
      className="relative overflow-hidden bg-espresso py-24 text-cream sm:py-32"
    >
      {/* glossy coffee leaf bleeding in from the bottom-left corner for depth */}
      <motion.img
        src={decor.leaf}
        alt=""
        aria-hidden="true"
        loading="lazy"
        style={{ y: leafY }}
        className="pointer-events-none absolute -left-24 bottom-0 z-0 w-64 rotate-[12deg] opacity-30 blur-[2px] sm:w-80"
      />
      {/* faint warm glow top-right */}
      <div
        className="pointer-events-none absolute inset-0 -z-0"
        style={{
          background:
            'radial-gradient(45% 45% at 88% 12%, color-mix(in srgb, var(--color-caramel) 16%, transparent), transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 md:grid-cols-2 md:gap-16">
        {/* ── Left: eyebrow, headline, body, CTA ─────────────────────────── */}
        <div>
          <Reveal>
            <p className="eyebrow text-caramel">{about.eyebrow}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display mt-4 text-4xl font-semibold leading-[1.05] tracking-tight text-cream sm:text-5xl lg:text-6xl">
              <AccentTitle title={about.title} accentWord={about.accentWord} />
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-cream/75">{about.body}</p>
          </Reveal>
          <Reveal delay={0.24}>
            <a
              href={about.cta.href}
              className="group mt-9 inline-flex items-center gap-2 rounded-full bg-caramel px-8 py-3.5 text-base font-semibold text-espresso shadow-btn transition-all hover:-translate-y-0.5 hover:bg-terracotta hover:text-cream"
            >
              {about.cta.label}
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>

        {/* ── Right: value points with caramel-outlined icon badges ──────── */}
        <ul className="space-y-6">
          {about.valueProps.map((prop, i) => {
            const Icon = iconMap[prop.icon] || Coffee
            return (
              <Reveal
                as="li"
                key={prop.text}
                delay={0.15 + i * 0.1}
                className="flex items-center gap-5"
              >
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border-2 border-caramel/60 text-caramel">
                  <Icon className="h-6 w-6" strokeWidth={1.8} />
                </span>
                <span className="text-lg font-medium text-cream/90">{prop.text}</span>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
