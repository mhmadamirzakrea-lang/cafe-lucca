import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Plus, Minus, Trash2, ShoppingBag, Check, Loader2, ArrowLeft } from 'lucide-react'
import { businessConfig } from '../businessConfig'
import { useLang } from '../LanguageContext'
import { useCart } from '../CartContext'

const emptyForm = { name: '', email: '', pickup: '', note: '' }

export default function CartDrawer() {
  const { currency, brand, formspreeEndpoint } = businessConfig
  const { cart } = useLang().content
  const { items, changeQty, removeItem, clearCart, isOpen, closeCart, count, total } = useCart()

  const [step, setStep] = useState('cart') // 'cart' | 'details' | 'confirmation'
  const [status, setStatus] = useState('idle') // 'idle' | 'sending' | 'error'
  const [form, setForm] = useState(emptyForm)
  const [confirmation, setConfirmation] = useState(null) // snapshot of placed order

  // close on Escape while open
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => e.key === 'Escape' && closeCart()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, closeCart])

  // reset the whole flow whenever the drawer fully closes
  useEffect(() => {
    if (!isOpen) {
      setStep('cart')
      setStatus('idle')
      setConfirmation(null)
      setForm(emptyForm)
    }
  }, [isOpen])

  const money = (n) => `${currency}${n.toFixed(2)}`
  const setField = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const handlePlaceOrder = async (e) => {
    e.preventDefault()
    setStatus('sending')
    const orderNo = Math.floor(1000 + Math.random() * 9000)
    const itemsText = items
      .map((i) => `${i.qty} × ${i.name} — ${money(i.price)} ea = ${money(i.price * i.qty)}`)
      .join('\n')

    const payload = {
      orderNumber: orderNo,
      name: form.name,
      email: form.email,
      pickupTime: form.pickup,
      note: form.note || '—',
      items: itemsText,
      total: money(total),
      _replyto: form.email,
      _subject: `New ${brand.name} Order #${orderNo}`,
    }

    try {
      const res = await fetch(formspreeEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) throw new Error('Request failed')
      // success: snapshot the order, empty the cart (badge -> 0), show confirmation
      setConfirmation({
        items: items.map((p) => ({ ...p })),
        total,
        orderNo,
        email: form.email,
      })
      clearCart()
      setStatus('idle')
      setStep('confirmation')
    } catch {
      // failure: keep the cart + details, let them retry
      setStatus('error')
    }
  }

  const handleDone = () => {
    closeCart() // the close effect resets step/status/confirmation/form
    clearCart()
  }

  const headerLabel = confirmation ? cart.confirmedTitle : cart.title
  const inputClass =
    'w-full rounded-xl border border-cream/15 bg-espresso/50 px-4 py-3 text-sm text-cream placeholder-cream/35 transition-colors focus:border-caramel focus:ring-2 focus:ring-caramel/30'

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeCart}
            className="fixed inset-0 z-[60] bg-espresso/70 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 36 }}
            role="dialog"
            aria-modal="true"
            aria-label={headerLabel}
            className="fixed inset-y-0 right-0 z-[61] flex w-full max-w-md flex-col border-l border-cream/10 bg-mocha text-cream shadow-2xl"
          >
            {/* header */}
            <div className="flex items-center justify-between border-b border-cream/10 px-6 py-5">
              <h2 className="font-display flex items-center gap-2.5 text-2xl font-semibold text-cream">
                {step === 'details' && (
                  <button
                    type="button"
                    onClick={() => {
                      setStep('cart')
                      setStatus('idle')
                    }}
                    aria-label={cart.backLabel}
                    className="grid h-8 w-8 place-items-center rounded-full text-cream-muted transition-colors hover:bg-cream/10 hover:text-cream"
                  >
                    <ArrowLeft className="h-5 w-5" />
                  </button>
                )}
                <ShoppingBag className="h-6 w-6 text-caramel" strokeWidth={1.8} />
                {step === 'details' ? cart.detailsTitle : cart.title}
                {step === 'cart' && count > 0 && (
                  <span className="text-lg text-cream-muted">({count})</span>
                )}
              </h2>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close cart"
                className="grid h-10 w-10 place-items-center rounded-full text-cream-muted transition-colors hover:bg-cream/10 hover:text-cream"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* body — smooth swap between steps */}
            <AnimatePresence mode="wait" initial={false}>
              {/* ── Confirmation ─────────────────────────────────────────── */}
              {step === 'confirmation' && confirmation ? (
                <motion.div
                  key="confirmation"
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-1 flex-col overflow-y-auto px-6 py-8 text-center"
                >
                  <motion.span
                    initial={{ scale: 0, rotate: -25 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 16, delay: 0.1 }}
                    className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-caramel text-espresso shadow-glow"
                  >
                    <Check className="h-10 w-10" strokeWidth={2.6} />
                  </motion.span>

                  <h3 className="font-display mt-6 text-2xl font-semibold text-cream sm:text-3xl">
                    {cart.confirmedTitle}
                  </h3>
                  <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-cream-muted">
                    {cart.confirmedText}
                  </p>
                  <p className="mt-4 text-sm font-semibold tracking-wide text-caramel">
                    {cart.orderLabel} #{confirmation.orderNo}
                  </p>
                  <p className="mx-auto mt-2 max-w-xs text-xs leading-relaxed text-cream-muted">
                    {cart.sentToNote.replace('{email}', confirmation.email)}
                  </p>

                  <ul className="mt-8 space-y-2.5 border-t border-cream/10 pt-6 text-left">
                    {confirmation.items.map((item) => (
                      <li key={item.name} className="flex items-center justify-between gap-3 text-sm">
                        <span className="text-cream-muted">
                          <span className="font-semibold text-cream">{item.qty}×</span> {item.name}
                        </span>
                        <span className="font-medium text-cream">{money(item.price * item.qty)}</span>
                      </li>
                    ))}
                    <li className="flex items-center justify-between gap-3 border-t border-cream/10 pt-3">
                      <span className="text-base font-medium text-cream-muted">
                        {cart.totalPaidLabel}
                      </span>
                      <span className="font-display text-xl font-semibold text-caramel">
                        {money(confirmation.total)}
                      </span>
                    </li>
                  </ul>

                  <button
                    type="button"
                    onClick={handleDone}
                    className="mt-auto w-full rounded-full bg-caramel py-3.5 text-center text-base font-semibold text-espresso transition-all hover:bg-terracotta hover:text-cream"
                  >
                    {cart.doneLabel}
                  </button>
                </motion.div>
              ) : /* ── Details form ────────────────────────────────────────── */
              step === 'details' ? (
                <motion.form
                  key="details"
                  onSubmit={handlePlaceOrder}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="flex min-h-0 flex-1 flex-col"
                >
                  <div className="flex-1 space-y-4 overflow-y-auto px-6 py-6">
                    <label className="block">
                      <span className="mb-1.5 block text-sm font-medium text-cream-muted">
                        {cart.nameLabel}
                      </span>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={setField('name')}
                        placeholder={cart.namePlaceholder}
                        className={inputClass}
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-sm font-medium text-cream-muted">
                        {cart.emailLabel}
                      </span>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={setField('email')}
                        placeholder={cart.emailPlaceholder}
                        className={inputClass}
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-sm font-medium text-cream-muted">
                        {cart.pickupLabel}
                      </span>
                      <input
                        type="time"
                        required
                        value={form.pickup}
                        onChange={setField('pickup')}
                        className={`${inputClass} [color-scheme:dark]`}
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-sm font-medium text-cream-muted">
                        {cart.noteLabel}
                      </span>
                      <textarea
                        rows={2}
                        value={form.note}
                        onChange={setField('note')}
                        placeholder={cart.notePlaceholder}
                        className={`${inputClass} resize-none`}
                      />
                    </label>
                  </div>

                  {/* footer: total + place order */}
                  <div className="border-t border-cream/10 px-6 py-5">
                    <div className="mb-4 flex items-baseline justify-between">
                      <span className="text-lg font-medium text-cream-muted">{cart.total}</span>
                      <span className="font-display text-2xl font-semibold text-cream">
                        {money(total)}
                      </span>
                    </div>

                    {status === 'error' && (
                      <p
                        role="alert"
                        className="mb-3 rounded-xl border border-terracotta/40 bg-terracotta/15 px-4 py-3 text-center text-sm text-cream"
                      >
                        {cart.errorText}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-caramel py-3.5 text-center text-base font-semibold text-espresso transition-all hover:bg-terracotta hover:text-cream disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:bg-caramel disabled:hover:text-espresso"
                    >
                      {status === 'sending' ? (
                        <>
                          <Loader2 className="h-5 w-5 animate-spin" />
                          {cart.placingOrder}
                        </>
                      ) : (
                        cart.placeOrder
                      )}
                    </button>
                  </div>
                </motion.form>
              ) : /* ── Empty cart ──────────────────────────────────────────── */
              items.length === 0 ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center"
                >
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-cream/5 text-caramel">
                    <ShoppingBag className="h-8 w-8" strokeWidth={1.5} />
                  </span>
                  <p className="font-display text-xl font-semibold text-cream">{cart.empty}</p>
                  <p className="text-sm text-cream-muted">{cart.emptyHint}</p>
                </motion.div>
              ) : (
                /* ── Cart list ───────────────────────────────────────────── */
                <motion.div
                  key="cart"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex min-h-0 flex-1 flex-col"
                >
                  <ul className="flex-1 divide-y divide-cream/10 overflow-y-auto px-6">
                    {items.map((item) => (
                      <li key={item.name} className="flex items-center gap-4 py-4">
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-medium text-cream">{item.name}</p>
                          <p className="mt-0.5 text-sm text-cream-muted">{money(item.price)}</p>
                        </div>

                        <div className="flex items-center gap-1 rounded-full border border-cream/15 p-1">
                          <button
                            type="button"
                            onClick={() => changeQty(item.name, -1)}
                            aria-label={`Decrease ${item.name}`}
                            className="grid h-7 w-7 place-items-center rounded-full text-cream transition-colors hover:bg-caramel hover:text-espresso"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="w-6 text-center text-sm font-semibold tabular-nums text-cream">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => changeQty(item.name, 1)}
                            aria-label={`Increase ${item.name}`}
                            className="grid h-7 w-7 place-items-center rounded-full text-cream transition-colors hover:bg-caramel hover:text-espresso"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="flex w-20 flex-col items-end">
                          <span className="font-display font-semibold text-caramel">
                            {money(item.price * item.qty)}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeItem(item.name)}
                            aria-label={`${cart.removeLabel} ${item.name}`}
                            className="mt-1 text-cream-muted transition-colors hover:text-terracotta"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="border-t border-cream/10 px-6 py-5">
                    <div className="flex items-baseline justify-between">
                      <span className="text-lg font-medium text-cream-muted">{cart.total}</span>
                      <span className="font-display text-2xl font-semibold text-cream">
                        {money(total)}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setStep('details')}
                      className="mt-4 w-full rounded-full bg-caramel py-3.5 text-center text-base font-semibold text-espresso transition-all hover:bg-terracotta hover:text-cream"
                    >
                      {cart.checkout}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
