import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { businessConfig } from '../businessConfig'
import Reveal from './Reveal'
import { CheckIcon } from './icons'

export default function About() {
  const { about, decor } = businessConfig
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const leafY = useTransform(scrollYProgress, [0, 1], [40, -60])
  const titleLines = about.title.split('\n')

  return (
    <section id="about" ref={ref} className="relative overflow-hidden py-24 sm:py-32">
      {/* leaf accent bleeding in from the left edge */}
      <motion.img
        src={decor.leaf}
        alt=""
        aria-hidden="true"
        loading="lazy"
        style={{ y: leafY }}
        className="pointer-events-none absolute -left-24 top-10 z-0 w-52 rotate-[8deg] opacity-40 blur-[2px] sm:w-72"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 md:grid-cols-2 md:gap-16">
        {/* ── Image collage ─────────────────────────────────────────────── */}
        <div className="relative">
          <div className="grid grid-cols-5 grid-rows-6 gap-4 [aspect-ratio:5/6]">
            <Reveal
              y={40}
              className="col-span-3 row-span-4 overflow-hidden rounded-[2rem] shadow-xl shadow-espresso/10"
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
              className="col-span-2 row-span-3 self-end overflow-hidden rounded-[2rem] shadow-xl shadow-espresso/10"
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
              className="col-span-3 col-start-3 row-span-2 overflow-hidden rounded-[2rem] shadow-xl shadow-espresso/10"
            >
              <img
                src={about.collage[2].src}
                alt={about.collage[2].alt}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </Reveal>
          </div>

          {/* floating "since" badge */}
          <Reveal
            delay={0.3}
            className="absolute -bottom-5 left-6 rounded-2xl bg-mocha px-5 py-4 text-cream shadow-2xl"
          >
            <p className="font-display text-2xl font-semibold leading-none">10+</p>
            <p className="mt-1 text-xs text-cream/70">years of pour</p>
          </Reveal>
        </div>

        {/* ── Copy + value props ────────────────────────────────────────── */}
        <div>
          <Reveal>
            <p className="eyebrow text-caramel">{about.eyebrow}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display mt-4 text-4xl font-semibold leading-[1.02] tracking-tight text-espresso sm:text-5xl">
              {titleLines.map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-espresso/70">
              {about.body}
            </p>
          </Reveal>

          <ul className="mt-9 space-y-4">
            {about.valueProps.map((prop, i) => (
              <Reveal as="li" key={prop} delay={0.2 + i * 0.09} className="flex items-start gap-3.5">
                <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-sage/15 text-sage">
                  <CheckIcon className="h-4 w-4" />
                </span>
                <span className="text-base font-medium text-espresso/85">{prop}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
