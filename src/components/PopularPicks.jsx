import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ShoppingCart, ArrowRight } from 'lucide-react'
import { businessConfig } from '../businessConfig'
import { useLang } from '../LanguageContext'
import { resolveDrinkImage } from '../lib/drinkImages'
import Reveal from './Reveal'
import DrinkPlaceholder from './DrinkPlaceholder'
import { ArrowLeftIcon, ArrowRightIcon } from './icons'

function ProductCard({ product, currency }) {
  const [broken, setBroken] = useState(false)
  // image resolved from the product NAME (fuzzy filename match)
  const src = resolveDrinkImage(product.name)
  const showImage = src && !broken

  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      className="group relative flex w-[276px] shrink-0 snap-start flex-col overflow-hidden rounded-[1.5rem] border border-cream/10 bg-coffee-brown shadow-card transition-shadow duration-300 hover:shadow-glow sm:w-[300px]"
    >
      {/* image area on top — universal placeholder underneath; the real photo
          covers it and blends into the card via a bottom gradient */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <DrinkPlaceholder name={product.name} />
        {product.badge && (
          <span className="absolute left-4 top-4 z-20 rounded-full bg-caramel px-3 py-1 text-xs font-semibold text-espresso shadow-sm">
            {product.badge}
          </span>
        )}
        {showImage && (
          <img
            src={src}
            alt={product.name}
            loading="lazy"
            onError={() => setBroken(true)}
            className="relative z-10 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        {showImage && (
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-1/3 bg-gradient-to-t from-coffee-brown/80 to-transparent"
            aria-hidden="true"
          />
        )}
      </div>

      {/* body: name + price row, description, cart button bottom-right */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-xl font-semibold text-cream">{product.name}</h3>
          <span className="font-display shrink-0 text-xl font-semibold text-caramel">
            {currency}
            {Number(product.price).toFixed(2)}
          </span>
        </div>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-cream-muted">{product.desc}</p>

        <div className="mt-4 flex justify-end">
          <button
            type="button"
            aria-label={`Add ${product.name} to order`}
            className="grid h-10 w-10 place-items-center rounded-full bg-caramel text-espresso transition-all hover:scale-105 hover:bg-cream active:scale-95"
          >
            <ShoppingCart className="h-4.5 w-4.5" strokeWidth={1.9} />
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
      className={`absolute top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-cream/15 bg-mocha text-cream shadow-card transition-all hover:scale-105 hover:bg-caramel hover:text-espresso sm:grid ${
        isLeft ? 'left-1 sm:left-3' : 'right-1 sm:right-3'
      }`}
    >
      {isLeft ? <ArrowLeftIcon className="h-5 w-5" /> : <ArrowRightIcon className="h-5 w-5" />}
    </button>
  )
}

export default function PopularPicks() {
  const { currency, decor } = businessConfig
  const { content } = useLang()
  const { popularPicks } = content
  const trackRef = useRef(null)
  const sectionRef = useRef(null)

  // gentle scroll parallax for the background foliage
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const leafY1 = useTransform(scrollYProgress, [0, 1], [50, -50])
  const leafY2 = useTransform(scrollYProgress, [0, 1], [20, -80])
  const beansY = useTransform(scrollYProgress, [0, 1], [30, -30])

  const scrollBy = (dir) => {
    const el = trackRef.current
    if (!el) return
    const amount = el.clientWidth * 0.8
    el.scrollBy({ left: dir * amount, behavior: 'smooth' })
  }

  return (
    <section
      id="picks"
      ref={sectionRef}
      // continues the page's dark surface: flows out of About (mocha) and into
      // the Menu section (espresso) with no visible seam
      className="relative overflow-hidden bg-gradient-to-b from-mocha to-espresso py-24 sm:py-32"
    >
      {/* leaves + beans layered BEHIND the content, framing the corners */}
      <motion.img
        src={decor.leaf}
        alt=""
        aria-hidden="true"
        loading="lazy"
        onError={(e) => (e.currentTarget.style.display = 'none')}
        style={{ y: leafY1 }}
        className="pointer-events-none absolute -left-28 -top-12 z-0 w-80 rotate-[145deg] opacity-60 blur-[1px] sm:w-[26rem]"
      />
      <motion.img
        src={decor.leaf}
        alt=""
        aria-hidden="true"
        loading="lazy"
        onError={(e) => (e.currentTarget.style.display = 'none')}
        style={{ y: leafY2 }}
        className="pointer-events-none absolute -bottom-16 -right-28 z-0 hidden w-[26rem] -rotate-[20deg] opacity-55 blur-[2px] md:block"
      />
      <motion.img
        src={decor.beans}
        alt=""
        aria-hidden="true"
        loading="lazy"
        onError={(e) => (e.currentTarget.style.display = 'none')}
        style={{ y: beansY }}
        className="pointer-events-none absolute -left-16 bottom-8 z-0 w-48 opacity-20 blur-[1px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* header */}
        <div className="text-center">
          <Reveal>
            <p className="eyebrow-script text-caramel">{popularPicks.eyebrow}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display mt-2 text-4xl font-semibold tracking-tight text-cream sm:text-5xl">
              {popularPicks.title}
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mx-auto mt-3 max-w-xl text-lg text-cream-muted">
              {popularPicks.subtitle}
            </p>
          </Reveal>
        </div>
      </div>

      {/* carousel with round side arrows */}
      <Reveal delay={0.1} amount={0.05} className="relative z-10 mt-12">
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

      {/* view full menu link */}
      {popularPicks.viewAllCta && (
        <Reveal delay={0.15} className="relative z-10 mt-10 flex justify-center">
          <a
            href={popularPicks.viewAllCta.href}
            className="group inline-flex items-center gap-2 rounded-full bg-caramel px-8 py-3.5 text-base font-semibold text-espresso shadow-btn transition-all hover:-translate-y-0.5 hover:bg-terracotta hover:text-cream"
          >
            {popularPicks.viewAllCta.label}
            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </Reveal>
      )}
    </section>
  )
}
