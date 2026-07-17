import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingCart } from 'lucide-react'
import { businessConfig } from '../businessConfig'
import { useLang } from '../LanguageContext'
import { resolveDrinkImage } from '../lib/drinkImages'
import Reveal from './Reveal'
import DrinkPlaceholder from './DrinkPlaceholder'
import { ChevronDownIcon } from './icons'

function MenuCard({ item, currency }) {
  const [broken, setBroken] = useState(false)
  // image resolved from the item NAME (fuzzy filename match); no exact path needed
  const src = resolveDrinkImage(item.name)
  const showImage = src && !broken

  return (
    <motion.article
      variants={{
        hidden: { opacity: 0, y: 26 },
        show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
      }}
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      className="group flex flex-col overflow-hidden rounded-[1.5rem] border border-cream/10 bg-coffee-brown shadow-card transition-shadow duration-300 hover:shadow-glow"
    >
      {/* image — the universal placeholder sits underneath; the real photo
          covers it when present, and hides itself if the file is missing */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <DrinkPlaceholder name={item.name} />
        {showImage && (
          <img
            src={src}
            alt={item.name}
            loading="lazy"
            onError={() => setBroken(true)}
            className="relative z-10 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        {/* bottom blend into the card so text below stays readable */}
        {showImage && (
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-1/3 bg-gradient-to-t from-coffee-brown/80 to-transparent"
            aria-hidden="true"
          />
        )}
      </div>

      {/* body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-lg font-semibold leading-tight text-cream">
            {item.name}
          </h3>
          <span className="font-display shrink-0 text-lg font-semibold text-caramel">
            {currency}
            {Number(item.price).toFixed(2)}
          </span>
        </div>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-cream-muted">{item.desc}</p>

        <div className="mt-4 flex justify-end">
          <button
            type="button"
            aria-label={`Add ${item.name} to order`}
            className="grid h-10 w-10 place-items-center rounded-full bg-caramel text-espresso transition-all hover:scale-105 hover:bg-cream active:scale-95"
          >
            <ShoppingCart className="h-4.5 w-4.5" strokeWidth={1.9} />
          </button>
        </div>
      </div>
    </motion.article>
  )
}

// Shared stagger container variants (active-category grid + expanded grids).
const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } },
}

const gridClass = 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'

export default function MenuSection() {
  const { currency, decor } = businessConfig
  const { content } = useLang()
  const { menu, menuSection } = content
  const [activeId, setActiveId] = useState(menu[0]?.id)
  const [expanded, setExpanded] = useState(false)
  const activeCategory = menu.find((c) => c.id === activeId) || menu[0]

  return (
    <section
      id="menu"
      className="relative overflow-hidden bg-gradient-to-b from-espresso to-mocha py-24 text-cream sm:py-32"
    >
      {/* glossy leaf accent behind the heading — visible but behind content */}
      <img
        src={decor.leaf}
        alt=""
        aria-hidden="true"
        loading="lazy"
        onError={(e) => (e.currentTarget.style.display = 'none')}
        className="pointer-events-none absolute -right-20 top-6 z-0 w-72 -rotate-[25deg] opacity-55 blur-[1.5px] sm:w-96"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* header */}
        <div className="text-center">
          <Reveal>
            <p className="eyebrow text-caramel">{menuSection.eyebrow}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display mt-3 text-4xl font-semibold tracking-tight text-cream sm:text-5xl">
              {menuSection.title}
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mx-auto mt-3 max-w-xl text-lg text-cream-muted">{menuSection.subtitle}</p>
          </Reveal>
        </div>

        {/* category tabs / filters */}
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
                      ? 'text-espresso'
                      : 'text-cream/70 ring-1 ring-cream/20 hover:text-caramel hover:ring-caramel/50'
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

        {/* ── Active category: EVERY item, in the full responsive grid.
            Re-keyed per category so cards re-animate on each tab switch. ── */}
        {!expanded && (
          <motion.div
            key={activeCategory.id}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.05 }}
            variants={containerVariants}
            className={`mt-12 ${gridClass}`}
          >
            {activeCategory.items.map((item) => (
              <MenuCard key={item.name} item={item} currency={currency} />
            ))}
          </motion.div>
        )}

        {/* ── Toggle: show every category at once / back to tabbed view ──── */}
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            aria-controls="full-menu"
            className="group inline-flex items-center gap-2 rounded-full border-2 border-cream/25 bg-cream/5 px-8 py-3.5 text-base font-semibold text-cream transition-all hover:border-cream/50 hover:bg-cream/10"
          >
            {expanded ? menuSection.collapseLabel : menuSection.expandLabel}
            <ChevronDownIcon
              className={`h-5 w-5 transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
            />
          </button>
        </div>

        {/* ── Expanded: all 5 categories with their complete item lists ──── */}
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
                    <h3 className="font-display text-2xl font-semibold text-cream">{cat.title}</h3>
                    <div className="mt-3 h-px w-full bg-cream/15" />
                    <motion.div
                      initial="hidden"
                      whileInView="show"
                      viewport={{ once: true, amount: 0.03 }}
                      variants={containerVariants}
                      className={`mt-8 ${gridClass}`}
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
