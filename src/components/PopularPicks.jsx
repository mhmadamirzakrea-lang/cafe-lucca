import { useRef } from 'react'
import { motion } from 'framer-motion'
import { businessConfig } from '../businessConfig'
import Reveal from './Reveal'
import { PlusIcon, ArrowLeftIcon, ArrowRightIcon } from './icons'

function ProductCard({ product, currency }) {
  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      className="group relative flex w-[276px] shrink-0 snap-start flex-col overflow-hidden rounded-[1.5rem] border border-cream/10 bg-coffee-brown shadow-card ring-1 ring-espresso/20 transition-shadow duration-300 hover:shadow-card-hover sm:w-[300px]"
    >
      {/* image area on top */}
      <div className="relative aspect-[4/3] overflow-hidden bg-espresso/40">
        {product.badge && (
          <span className="absolute left-4 top-4 z-10 rounded-full bg-caramel px-3 py-1 text-xs font-semibold text-espresso shadow-sm">
            {product.badge}
          </span>
        )}
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* body: name + price row, description, add button bottom-right */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-xl font-semibold text-cream">{product.name}</h3>
          <span className="font-display shrink-0 text-xl font-semibold text-caramel">
            {currency}
            {Number(product.price).toFixed(2)}
          </span>
        </div>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-cream/60">{product.desc}</p>

        <div className="mt-4 flex justify-end">
          <button
            type="button"
            aria-label={`Add ${product.name} to order`}
            className="grid h-10 w-10 place-items-center rounded-full bg-caramel text-espresso transition-all hover:scale-105 hover:bg-cream active:scale-95"
          >
            <PlusIcon className="h-5 w-5" />
          </button>
        </div>
      </div>
    </motion.article>
  )
}

// Round arrow button used on the left/right edges of the strip.
function ArrowButton({ dir, onClick }) {
  const isLeft = dir < 0
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isLeft ? 'Previous drinks' : 'Next drinks'}
      className={`absolute top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-espresso text-cream shadow-card ring-1 ring-cream/10 transition-all hover:scale-105 hover:bg-caramel hover:text-espresso sm:grid ${
        isLeft ? 'left-1 sm:left-3' : 'right-1 sm:right-3'
      }`}
    >
      {isLeft ? <ArrowLeftIcon className="h-5 w-5" /> : <ArrowRightIcon className="h-5 w-5" />}
    </button>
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
        {/* header */}
        <div className="text-center">
          <Reveal>
            <p className="eyebrow text-caramel">{popularPicks.eyebrow}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display mt-3 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
              {popularPicks.title}
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mx-auto mt-3 max-w-xl text-lg text-ink/60">{popularPicks.subtitle}</p>
          </Reveal>
        </div>
      </div>

      {/* carousel with round side arrows */}
      <Reveal delay={0.1} amount={0.05} className="relative mt-12">
        <ArrowButton dir={-1} onClick={() => scrollBy(-1)} />
        <ArrowButton dir={1} onClick={() => scrollBy(1)} />

        <div
          ref={trackRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-5 pb-4 sm:px-14 lg:mx-auto lg:max-w-7xl"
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
