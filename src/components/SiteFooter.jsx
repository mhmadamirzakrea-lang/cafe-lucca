import { useState } from 'react'
import { motion } from 'framer-motion'
import { businessConfig } from '../businessConfig'
import { useLang } from '../LanguageContext'
import Reveal from './Reveal'
import { CheckIcon } from './icons'

function Newsletter() {
  const { newsletter } = useLang().content
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const onSubmit = (e) => {
    e.preventDefault()
    // Demo only — no data leaves the browser. Wire this to your provider.
    if (!email) return
    setSent(true)
    setEmail('')
  }

  return (
    <Reveal className="relative z-10 mx-auto max-w-3xl rounded-[2rem] bg-cream/5 p-8 text-center ring-1 ring-cream/10 backdrop-blur-sm sm:p-12">
      <h2 className="font-display text-3xl font-semibold tracking-tight text-cream sm:text-4xl">
        {newsletter.title}
      </h2>
      <p className="mx-auto mt-4 max-w-xl text-cream/65">{newsletter.subtitle}</p>

      {sent ? (
        <div className="mx-auto mt-8 flex max-w-md items-center justify-center gap-3 rounded-full bg-sage/25 px-6 py-4 text-sm font-medium text-cream ring-1 ring-sage/40">
          <CheckIcon className="h-5 w-5" />
          {newsletter.successMessage}
        </div>
      ) : (
        <form
          onSubmit={onSubmit}
          className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
        >
          <label htmlFor="newsletter-email" className="sr-only">
            {newsletter.emailLabel}
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={newsletter.placeholder}
            className="w-full rounded-full border border-cream/20 bg-coffee-brown/50 px-6 py-3.5 text-cream placeholder-cream/40 transition-colors focus:border-caramel focus:ring-2 focus:ring-caramel/40"
          />
          <button
            type="submit"
            className="shrink-0 rounded-full bg-caramel px-7 py-3.5 font-semibold text-espresso transition-all hover:-translate-y-0.5 hover:bg-terracotta hover:text-cream"
          >
            {newsletter.buttonLabel}
          </button>
        </form>
      )}
    </Reveal>
  )
}

export default function SiteFooter() {
  const { brand, decor } = businessConfig
  const { footer } = useLang().content

  return (
    <footer id="contact" className="relative overflow-hidden bg-espresso text-cream">
      {/* beans subtly framing the corners */}
      <img
        src={decor.beans}
        alt=""
        aria-hidden="true"
        loading="lazy"
        onError={(e) => (e.currentTarget.style.display = 'none')}
        className="pointer-events-none absolute -left-16 -top-10 w-56 opacity-25 blur-[1px]"
      />
      <img
        src={decor.beans}
        alt=""
        aria-hidden="true"
        loading="lazy"
        onError={(e) => (e.currentTarget.style.display = 'none')}
        className="pointer-events-none absolute -bottom-12 -right-16 w-64 rotate-180 opacity-20 blur-[1px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
        <Newsletter />

        {/* divider */}
        <div className="my-16 h-px bg-cream/10" />

        {/* footer grid */}
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* brand + blurb + socials */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-cream/10 text-cream">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
                  <path d="M5 9h11v4c0 3-2 5-5.5 5S5 16 5 13z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                  <path d="M16 10.5c3-.6 4 2 2.4 3.5-1 .9-2.2.9-3 .3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </span>
              <span className="font-display text-xl font-semibold text-cream">{brand.name}</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/60">{footer.blurb}</p>
            <div className="mt-6 flex gap-3">
              {footer.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-cream/15 px-4 py-2 text-xs font-medium text-cream/75 transition-colors hover:border-caramel hover:text-caramel"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          {/* link columns */}
          {footer.columns.map((col) => (
            <div key={col.heading}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-cream/50">
                {col.heading}
              </h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-cream/75 transition-colors hover:text-caramel"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-cream/50">
              {footer.contact.heading}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-cream/75">
              <li>{footer.contact.address}</li>
              <li>
                <a href={`tel:${footer.contact.phone}`} className="transition-colors hover:text-caramel">
                  {footer.contact.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${footer.contact.email}`} className="transition-colors hover:text-caramel">
                  {footer.contact.email}
                </a>
              </li>
              <li className="text-cream/50">{footer.contact.hours}</li>
            </ul>
          </div>
        </div>

        {/* legal */}
        <div className="mt-16 border-t border-cream/10 pt-8 text-center text-xs text-cream/40">
          {footer.legal}
        </div>
      </div>
    </footer>
  )
}
