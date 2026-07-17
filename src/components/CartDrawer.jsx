import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Plus, Minus, Trash2, ShoppingBag, Check } from 'lucide-react'
import { businessConfig } from '../businessConfig'
import { useLang } from '../LanguageContext'
import { useCart } from '../CartContext'

export default function CartDrawer() {
  const { currency } = businessConfig
  const { cart } = useLang().content
  const { items, changeQty, removeItem, clearCart, isOpen, closeCart, count, total } = useCart()

  // Snapshot of a placed order; when set, the drawer shows the confirmation view.
  const [confirmation, setConfirmation] = useState(null)

  // close on Escape while open
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => e.key === 'Escape' && closeCart()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, closeCart])

  // reset the confirmation view whenever the drawer fully closes
  useEffect(() => {
    if (!isOpen) setConfirmation(null)
  }, [isOpen])

  const money = (n) => `${currency}${n.toFixed(2)}`

  const handleCheckout = () => {
    // capture the order, then empty the cart (badge -> 0) and show confirmation
    setConfirmation({
      items: items.map((p) => ({ ...p })),
      total,
      orderNo: Math.floor(1000 + Math.random() * 9000),
    })
    clearCart()
  }

  const handleDone = () => {
    closeCart() // the effect above clears `confirmation` on close
    clearCart()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeCart}
            className="fixed inset-0 z-[60] bg-espresso/70 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 36 }}
            role="dialog"
            aria-modal="true"
            aria-label={confirmation ? cart.confirmedTitle : cart.title}
            className="fixed inset-y-0 right-0 z-[61] flex w-full max-w-md flex-col border-l border-cream/10 bg-mocha text-cream shadow-2xl"
          >
            {/* header */}
            <div className="flex items-center justify-between border-b border-cream/10 px-6 py-5">
              <h2 className="font-display flex items-center gap-2.5 text-2xl font-semibold text-cream">
                <ShoppingBag className="h-6 w-6 text-caramel" strokeWidth={1.8} />
                {cart.title}
                {!confirmation && count > 0 && (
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

            {/* body — smooth swap between cart view and confirmation view */}
            <AnimatePresence mode="wait" initial={false}>
              {confirmation ? (
                <motion.div
                  key="confirmation"
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-1 flex-col overflow-y-auto px-6 py-8 text-center"
                >
                  {/* popping check badge */}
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

                  {/* order summary */}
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
              ) : items.length === 0 ? (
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

                        {/* qty stepper */}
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

                        {/* line price + remove */}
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

                  {/* footer */}
                  <div className="border-t border-cream/10 px-6 py-5">
                    <div className="flex items-baseline justify-between">
                      <span className="text-lg font-medium text-cream-muted">{cart.total}</span>
                      <span className="font-display text-2xl font-semibold text-cream">
                        {money(total)}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleCheckout}
                      className="mt-4 w-full rounded-full bg-caramel py-3.5 text-center text-base font-semibold text-espresso transition-all hover:bg-terracotta hover:text-cream"
                    >
                      {cart.checkout}
                    </button>
                    <p className="mt-3 text-center text-xs text-cream-muted">{cart.demoNote}</p>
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
