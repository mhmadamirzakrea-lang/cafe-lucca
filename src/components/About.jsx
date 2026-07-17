import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Leaf, Flame, Coffee, Heart, ArrowRight } from 'lucide-react'
import { businessConfig } from '../businessConfig'
import { useLang } from '../LanguageContext'
import Reveal from './Reveal'

const iconMap = { Leaf, Flame, Coffee, Heart }

// Rounded collage frame: real photo with a soft dark gradient so it blends
// into the dark section. Falls back to a clean neutral dark panel if missing.
function CollageFrame({ image, className = '', delay = 0 }) {
  return (
    <Reveal
      y={40}
      delay={delay}
      className={`relative overflow-hidden rounded-[2rem] bg-coffee-brown shadow-card ring-1 ring-cream/10 ${className}`}
    >
      <img
        src={image.src}
        alt={image.alt}
        loading="lazy"
        onError={(e) => (e.currentTarget.style.display = 'none')}
        className="h-full w-full object-cover"
      />
      {/* vignette: blends the photo into the espresso background */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/50 via-transparent to-espresso/15"
        aria-hidden="true"
      />
    </Reveal>
  )
}

function AccentTitle({ title, accentWord }) {
  if (!accentWord || !title.includes(accentWord)) return <>{title}</>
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
  const { decor } = businessConfig
  const { content } = useLang()
  const { about } = content
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const leafY = useTransform(scrollYProgress, [0, 1], [70, -70])

  return (
    <section
      id="about"
      ref={ref}
      className="relative overflow-hidden bg-mocha py-24 text-cream sm:py-32"
    >
      {/* glossy leaf bleeding in from the right edge — behind content (z-0) */}
      <motion.img
        src={decor.leaf}
        alt=""
        aria-hidden="true"
        loading="lazy"
        onError={(e) => (e.currentTarget.style.display = 'none')}
        style={{ y: leafY }}
        className="pointer-events-none absolute -right-24 top-14 z-0 w-80 rotate-[160deg] opacity-60 blur-[1px] sm:w-[26rem]"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 md:grid-cols-2 md:gap-16">
        {/* ── Left: image collage ───────────────────────────────────────── */}
        <div className="relative">
          <div className="grid h-[440px] grid-cols-5 grid-rows-6 gap-4 sm:h-[520px]">
            <CollageFrame image={about.collage[0]} className="col-span-3 row-span-6" />
            <CollageFrame image={about.collage[1]} className="col-span-2 row-span-3" delay={0.12} />
            <CollageFrame image={about.collage[2]} className="col-span-2 row-span-3" delay={0.24} />
          </div>

          {/* floating "years" badge */}
          <Reveal
            delay={0.3}
            className="absolute -bottom-5 -right-3 rounded-2xl bg-caramel px-5 py-4 text-espresso shadow-glow sm:right-6"
          >
            <p className="font-display text-2xl font-semibold leading-none">
              {about.yearsBadge.value}
            </p>
            <p className="mt-1 text-xs font-medium text-espresso/80">{about.yearsBadge.label}</p>
          </Reveal>
        </div>

        {/* ── Right: eyebrow, headline, body, value rows, CTA ────────────── */}
        <div>
          <Reveal>
            <p className="eyebrow-script text-caramel">{about.eyebrow}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display mt-2 text-4xl font-semibold leading-[1.05] tracking-tight text-cream sm:text-5xl">
              <AccentTitle title={about.title} accentWord={about.accentWord} />
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-cream-muted">{about.body}</p>
          </Reveal>

          <ul className="mt-8 space-y-5">
            {about.valueProps.map((prop, i) => {
              const Icon = iconMap[prop.icon] || Coffee
              return (
                <Reveal
                  as="li"
                  key={prop.text}
                  delay={0.22 + i * 0.09}
                  className="flex items-center gap-4"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-caramel/60 text-caramel">
                    <Icon className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                  <span className="text-base font-medium text-cream/90">{prop.text}</span>
                </Reveal>
              )
            })}
          </ul>

          <Reveal delay={0.6}>
            <a
              href={about.cta.href}
              className="group mt-9 inline-flex items-center gap-2 rounded-full bg-caramel px-8 py-3.5 text-base font-semibold text-espresso shadow-btn transition-all hover:-translate-y-0.5 hover:bg-terracotta hover:text-cream"
            >
              {about.cta.label}
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
