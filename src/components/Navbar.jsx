import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { businessConfig } from '../businessConfig'
import { useLang } from '../LanguageContext'

// EN / NL switcher — active language highlighted in caramel.
function LanguageToggle({ className = '' }) {
  const { lang, setLang } = useLang()
  return (
    <div
      className={`flex items-center gap-0.5 rounded-full ring-1 ring-cream/20 ${className}`}
      role="group"
      aria-label="Language"
    >
      {businessConfig.languages.map(({ code, label }) => {
        const active = code === lang
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={active}
            className={`rounded-full px-3 py-1.5 text-xs font-bold tracking-wide transition-colors ${
              active ? 'bg-caramel text-espresso' : 'text-cream-muted hover:text-caramel'
            }`}
          >
            {label}
          </button>
        )
      })}
    </div>
  )
}

export default function Navbar() {
  const { brand } = businessConfig
  const { content } = useLang()
  const { nav } = content
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div
        className={`transition-all duration-300 ${
          scrolled ? 'bg-espresso/85 shadow-nav backdrop-blur-md' : 'bg-transparent'
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          {/* Brand */}
          <a href="#home" className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-caramel text-espresso">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
                <path
                  d="M5 9h11v4c0 3-2 5-5.5 5S5 16 5 13z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <path
                  d="M16 10.5c3-.6 4 2 2.4 3.5-1 .9-2.2.9-3 .3"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="font-display text-xl font-semibold tracking-tight text-cream">
              {brand.name}
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-8 md:flex">
            {nav.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-cream-muted transition-colors hover:text-caramel"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            {/* language toggle — desktop, next to the CTA */}
            <LanguageToggle className="hidden md:flex" />

            <a
              href={nav.cta.href}
              className="hidden rounded-full bg-caramel px-5 py-2.5 text-sm font-semibold text-espresso shadow-sm transition-all hover:bg-terracotta hover:text-cream hover:shadow-md sm:inline-block"
            >
              {nav.cta.label}
            </a>

            {/* Mobile toggle */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={open}
              className="grid h-10 w-10 place-items-center rounded-full text-cream md:hidden"
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
              </svg>
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden bg-mocha/95 backdrop-blur-md md:hidden"
          >
            <ul className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4">
              {nav.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-3 text-base font-medium text-cream-muted transition-colors hover:bg-coffee-brown hover:text-caramel"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              {/* language toggle — mobile, inside the menu */}
              <li className="px-4 py-2">
                <LanguageToggle className="w-fit" />
              </li>
              <li>
                <a
                  href={nav.cta.href}
                  onClick={() => setOpen(false)}
                  className="mt-2 block rounded-full bg-caramel px-4 py-3 text-center text-base font-semibold text-espresso"
                >
                  {nav.cta.label}
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
