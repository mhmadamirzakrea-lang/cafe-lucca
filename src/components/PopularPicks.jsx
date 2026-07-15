import { useRef } from 'react'
import { motion } from 'framer-motion'
import { businessConfig } from '../businessConfig'
import Reveal from './Reveal'
import { PlusIcon, ArrowLeftIcon, ArrowRightIcon } from './icons'

function ProductCard({ product, currency }) {
  return (
    <motion.article
      whileHover={{ y: -10 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      className="group relative flex w-[276px] shrink-0 snap-start flex-col overflow-hidden rounded-[1.75rem] bg-cream shadow-[0_20px_45px_-24px_rgba(46,29,20,0.5)] ring-1 ring-espresso/5 sm:w-[300px]"
    >
      {/* image */}
      <div className="relative overflow-hidden bg-latte">
        {product.badge && (
          <span className="absolute left-4 top-4 z-10 rounded-full bg-terracotta px-3 py-1 text-xs font-semibold text-white shadow-sm">
            {product.badge}
          </span>
        )}
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* body */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl font-semibold text-espresso">{product.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-espresso/60">{product.desc}</p>

        <div className="mt-5 flex items-center justify-between">
          <span className="font-display text-2xl font-semibold text-terracotta">
            {currency}
            {product.price}
          </span>
          <button
            type="button"
            aria-label={`Add ${product.name} to cart`}
            className="grid h-11 w-11 place-items-center rounded-full bg-mocha text-cream transition-all hover:scale-105 hover:bg-caramel active:scale-95"
          >
            <PlusIcon className="h-5 w-5" />
          </button>
        </div>
      </div>
    </motion.article>
  )
}

export default function PopularPicks() {
  const { popularPicks, currency } = businessConfig
  const trackRef = useRef(null)

  const scrollBy = (dir) => {
    const el = trackRef.current
    if (!el) return
    const amount = el.clientWidth * 0.8
    el.scrollBy({ left: dir * amount, behavior: 'smooth' })
  }

  return (
    <section id="picks" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* header row */}
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Reveal>
              <p className="eyebrow text-caramel">{popularPicks.eyebrow}</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-display mt-3 text-4xl font-semibold tracking-tight text-espresso sm:text-5xl">
                {popularPicks.title}
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-3 text-lg text-espresso/60">{popularPicks.subtitle}</p>
            </Reveal>
          </div>

          {/* arrows (hidden on small — swipe instead) */}
          <Reveal delay={0.2} className="hidden gap-3 sm:flex">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              aria-label="Previous drinks"
              className="grid h-12 w-12 place-items-center rounded-full border-2 border-espresso/15 text-espresso transition-all hover:border-caramel hover:bg-caramel hover:text-white"
            >
              <ArrowLeftIcon className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              aria-label="Next drinks"
              className="grid h-12 w-12 place-items-center rounded-full border-2 border-espresso/15 text-espresso transition-all hover:border-caramel hover:bg-caramel hover:text-white"
            >
              <ArrowRightIcon className="h-5 w-5" />
            </button>
          </Reveal>
        </div>
      </div>

      {/* carousel track — full-bleed, snap scrolling */}
      <Reveal delay={0.1} amount={0.05} className="mt-12">
        <div
          ref={trackRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-5 pb-4 sm:px-8 lg:mx-auto lg:max-w-7xl"
        >
          {popularPicks.products.map((product) => (
            <ProductCard key={product.name} product={product} currency={currency} />
          ))}
          {/* trailing spacer so the last card isn't flush to the edge */}
          <div className="w-1 shrink-0" aria-hidden="true" />
        </div>
      </Reveal>
    </section>
  )
}
