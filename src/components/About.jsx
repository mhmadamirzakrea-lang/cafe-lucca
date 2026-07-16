import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Leaf, Flame, Coffee, Heart, ArrowRight } from 'lucide-react'
import { businessConfig } from '../businessConfig'
import Reveal from './Reveal'

const iconMap = { Leaf, Flame, Coffee, Heart }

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
  const { about, decor } = businessConfig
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
      {/* glossy leaf bleeding in from the right edge */}
      <motion.img
        src={decor.leaf}
        alt=""
        aria-hidden="true"
        loading="lazy"
        style={{ y: leafY }}
        className="pointer-events-none absolute -right-24 top-16 z-0 w-64 rotate-[150deg] opacity-30 blur-[2px] sm:w-80"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 md:grid-cols-2 md:gap-16">
        {/* ── Left: image collage ───────────────────────────────────────── */}
        <div className="relative">
          <div className="grid h-[440px] grid-cols-5 grid-rows-6 gap-4 sm:h-[520px]">
            <Reveal
              y={40}
              className="col-span-3 row-span-6 overflow-hidden rounded-[2rem] shadow-card ring-1 ring-cream/10"
            >
              <img
                src={about.collage[0].src}
                alt={about.collage[0].alt}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </Reveal>
            <Reveal
              y={40}
              delay={0.12}
              className="col-span-2 row-span-3 overflow-hidden rounded-[2rem] shadow-card ring-1 ring-cream/10"
            >
              <img
                src={about.collage[1].src}
                alt={about.collage[1].alt}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </Reveal>
            <Reveal
              y={40}
              delay={0.24}
              className="col-span-2 row-span-3 overflow-hidden rounded-[2rem] shadow-card ring-1 ring-cream/10"
            >
              <img
                src={about.collage[2].src}
                alt={about.collage[2].alt}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </Reveal>
          </div>

          {/* floating "years" badge */}
          <Reveal
            delay={0.3}
            className="absolute -bottom-5 -right-3 rounded-2xl bg-caramel px-5 py-4 text-espresso shadow-glow sm:right-6"
          >
            <p className="font-display text-2xl font-semibold leading-none">10+</p>
            <p className="mt-1 text-xs font-medium text-espresso/80">years of pour</p>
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
