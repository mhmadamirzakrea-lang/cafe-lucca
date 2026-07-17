import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react'
import { businessConfig } from '../businessConfig'
import { useLang } from '../LanguageContext'
import { useCart } from '../CartContext'

export default function CartDrawer() {
  const { currency } = businessConfig
  const { cart } = useLang().content
  const { items, changeQty, removeItem, isOpen, closeCart, count, total } = useCart()

  // close on Escape while open
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => e.key === 'Escape' && closeCart()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, closeCart])

  const money = (n) => `${currency}${n.toFixed(2)}`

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
            aria-label={cart.title}
            className="fixed inset-y-0 right-0 z-[61] flex w-full max-w-md flex-col border-l border-cream/10 bg-mocha text-cream shadow-2xl"
          >
            {/* header */}
            <div className="flex items-center justify-between border-b border-cream/10 px-6 py-5">
              <h2 className="font-display flex items-center gap-2.5 text-2xl font-semibold text-cream">
                <ShoppingBag className="h-6 w-6 text-caramel" strokeWidth={1.8} />
                {cart.title}
                {count > 0 && <span className="text-lg text-cream-muted">({count})</span>}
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

            {/* body */}
            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-cream/5 text-caramel">
                  <ShoppingBag className="h-8 w-8" strokeWidth={1.5} />
                </span>
                <p className="font-display text-xl font-semibold text-cream">{cart.empty}</p>
                <p className="text-sm text-cream-muted">{cart.emptyHint}</p>
              </div>
            ) : (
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
            )}

            {/* footer */}
            {items.length > 0 && (
              <div className="border-t border-cream/10 px-6 py-5">
                <div className="flex items-baseline justify-between">
                  <span className="text-lg font-medium text-cream-muted">{cart.total}</span>
                  <span className="font-display text-2xl font-semibold text-cream">{money(total)}</span>
                </div>
                <button
                  type="button"
                  className="mt-4 w-full rounded-full bg-caramel py-3.5 text-center text-base font-semibold text-espresso transition-all hover:bg-terracotta hover:text-cream"
                >
                  {cart.checkout}
                </button>
                <p className="mt-3 text-center text-xs text-cream-muted">{cart.demoNote}</p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
