import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { businessConfig } from '../businessConfig'
import Reveal from './Reveal'
import { PlusIcon, ArrowRightIcon, ChevronDownIcon } from './icons'

// Clean fallback shown until a real /images/*.jpg is dropped in (or if one is
// missing). Warm gradient + a simple coffee glyph so the grid never looks broken.
function MenuPlaceholder() {
  return (
    <div
      className="absolute inset-0 grid place-items-center"
      style={{
        background:
          'radial-gradient(120% 100% at 30% 20%, #f6ead9 0%, #e7d4bd 55%, #d8bd9c 100%)',
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 64" className="h-14 w-14 text-caramel/45" fill="none">
        <path
          d="M14 24h30v10c0 8-5 13-15 13S14 42 14 34z"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M44 27c8-1.6 11 5 6.5 9.5-2.6 2.6-6 2.6-8.5 1"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path d="M24 9c-2.5 3.5 2.5 5.5 0 9" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" opacity="0.7" />
        <path d="M33 7c-2.5 3.5 2.5 5.5 0 9" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" opacity="0.7" />
      </svg>
    </div>
  )
}

// `strip` = true gives the card a fixed min-width + scroll-snap alignment for the
// horizontal preview row. In grid mode the card fills its grid cell as before.
function MenuCard({ item, currency, strip = false }) {
  const [broken, setBroken] = useState(false)

  return (
    <motion.article
      variants={{
        hidden: { opacity: 0, y: 26 },
        show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
      }}
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      className={`group flex flex-col overflow-hidden rounded-[1.5rem] bg-cream shadow-[0_16px_40px_-28px_rgba(46,29,20,0.55)] ring-1 ring-espresso/5 transition-shadow duration-300 hover:shadow-[0_28px_55px_-24px_rgba(46,29,20,0.5)] ${
        strip ? 'w-[280px] shrink-0 snap-start sm:w-[300px]' : ''
      }`}
    >
      {/* image (placeholder sits underneath and shows through until the real
          photo loads, or if it's missing) */}
      <div className="relative aspect-[4/3] overflow-hidden bg-latte-deep">
        <MenuPlaceholder />
        {!broken && (
          <img
            src={item.img}
            alt={item.name}
            loading="lazy"
            onError={() => setBroken(true)}
            className="relative z-10 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
      </div>

      {/* body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-lg font-semibold leading-tight text-espresso">
            {item.name}
          </h3>
          <span className="font-display shrink-0 text-lg font-semibold text-terracotta">
            {currency}
            {Number(item.price).toFixed(2)}
          </span>
        </div>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-espresso/60">{item.desc}</p>

        <div className="mt-4 flex justify-end">
          <button
            type="button"
            aria-label={`Add ${item.name} to order`}
            className="grid h-10 w-10 place-items-center rounded-full bg-mocha text-cream transition-all hover:scale-105 hover:bg-caramel active:scale-95"
          >
            <PlusIcon className="h-5 w-5" />
          </button>
        </div>
      </div>
    </motion.article>
  )
}

// Shared stagger container variants (used by the preview strip and each
// expanded category grid).
const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
}

export default function MenuSection() {
  const { menu, menuSection, currency } = businessConfig
  const [activeId, setActiveId] = useState(menu[0]?.id)
  const [expanded, setExpanded] = useState(false)
  const activeCategory = menu.find((c) => c.id === activeId) || menu[0]

  // Track whether the preview strip can scroll further right, to show/hide the
  // right-edge fade + chevron affordance.
  const stripRef = useRef(null)
  const [canScrollRight, setCanScrollRight] = useState(false)

  const updateScrollHint = useCallback(() => {
    const el = stripRef.current
    if (!el) return
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8)
  }, [])

  // Recompute on category change (content changes + scroll resets) and on resize.
  useEffect(() => {
    updateScrollHint()
  }, [activeId, updateScrollHint])

  useEffect(() => {
    updateScrollHint()
    window.addEventListener('resize', updateScrollHint)
    return () => window.removeEventListener('resize', updateScrollHint)
  }, [updateScrollHint])

  const scrollRight = () => {
    stripRef.current?.scrollBy({ left: 320, behavior: 'smooth' })
  }

  return (
    <section id="menu" className="relative overflow-hidden py-24 sm:py-32">
      {/* subtle leaf accent framing the heading (decorative only) */}
      <img
        src={businessConfig.decor.leaf}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute -right-16 top-8 w-44 -rotate-[160deg] opacity-25 blur-[2px] sm:w-56"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* header */}
        <div className="text-center">
          <Reveal>
            <p className="eyebrow text-caramel">{menuSection.eyebrow}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display mt-3 text-4xl font-semibold tracking-tight text-espresso sm:text-5xl">
              {menuSection.title}
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mx-auto mt-3 max-w-xl text-lg text-espresso/60">{menuSection.subtitle}</p>
          </Reveal>
        </div>

        {/* category tabs */}
        <Reveal delay={0.1} className="mt-10">
          <div
            role="tablist"
            aria-label="Menu categories"
            className="flex flex-wrap justify-center gap-2.5 sm:gap-3"
          >
            {menu.map((cat) => {
              const active = cat.id === activeId
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveId(cat.id)}
                  className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-300 ${
                    active
                      ? 'text-cream'
                      : 'text-espresso/70 ring-1 ring-espresso/15 hover:text-terracotta hover:ring-terracotta/40'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="menuTabPill"
                      className="absolute inset-0 rounded-full bg-caramel shadow-md shadow-caramel/25"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{cat.title}</span>
                </button>
              )
            })}
          </div>
        </Reveal>

        {/* ── Preview strip: active category in a single horizontal, snap-
            scrolling row. Scroll right to reveal the rest. ──────────────── */}
        <div className="relative mt-12">
          <motion.div
            key={activeCategory.id}
            ref={stripRef}
            onScroll={updateScrollHint}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.05 }}
            variants={containerVariants}
            className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-4"
          >
            {activeCategory.items.map((item) => (
              <MenuCard key={item.name} item={item} currency={currency} strip />
            ))}
            {/* trailing spacer so the last card can snap clear of the edge */}
            <div className="w-1 shrink-0" aria-hidden="true" />
          </motion.div>

          {/* right-edge fade + chevron affordance (only while more to scroll) */}
          <AnimatePresence>
            {canScrollRight && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="pointer-events-none absolute bottom-4 right-0 top-0 flex w-28 items-center justify-end"
                style={{
                  background:
                    'linear-gradient(to right, rgba(241,228,211,0) 0%, rgba(241,228,211,0.75) 55%, rgba(241,228,211,0.96) 100%)',
                }}
                aria-hidden="true"
              >
                <button
                  type="button"
                  onClick={scrollRight}
                  aria-label="Scroll to see more drinks"
                  className="pointer-events-auto mr-1 grid h-11 w-11 place-items-center rounded-full bg-cream text-espresso shadow-[0_10px_25px_-8px_rgba(46,29,20,0.5)] ring-1 ring-espresso/10 transition-all hover:scale-105 hover:bg-caramel hover:text-white"
                >
                  <ArrowRightIcon className="h-5 w-5" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ── Toggle: reveal / hide the full menu inline ──────────────────── */}
        <div className="mt-9 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            aria-controls="full-menu"
            className="group inline-flex items-center gap-2 rounded-full border-2 border-espresso/20 bg-cream/50 px-8 py-3.5 text-base font-semibold text-espresso transition-all hover:border-espresso/40 hover:bg-cream"
          >
            {expanded ? 'Show Less' : 'View Full Menu'}
            <ChevronDownIcon
              className={`h-5 w-5 transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
            />
          </button>
        </div>

        {/* ── Expanded full menu: every item across every category, grouped,
            in the responsive grid. Height + opacity animate smoothly. ──── */}
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              id="full-menu"
              key="full-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="space-y-14 pt-14">
                {menu.map((cat) => (
                  <div key={cat.id}>
                    <h3 className="font-display text-2xl font-semibold text-espresso">
                      {cat.title}
                    </h3>
                    <div className="mt-3 h-px w-full bg-espresso/10" />
                    <motion.div
                      initial="hidden"
                      whileInView="show"
                      viewport={{ once: true, amount: 0.03 }}
                      variants={containerVariants}
                      className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                    >
                      {cat.items.map((item) => (
                        <MenuCard key={`${cat.id}-${item.name}`} item={item} currency={currency} />
                      ))}
                    </motion.div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
