import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingCart, Check } from 'lucide-react'
import { useCart } from '../CartContext'

// Round (+) button used on every drink card. Adds the item to the cart and
// briefly pulses + shows a check so the click is clearly confirmed.
export default function AddToCartButton({ item }) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  const handleClick = () => {
    addItem(item)
    setAdded(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setAdded(false), 900)
  }

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      aria-label={`Add ${item.name} to cart`}
      animate={added ? { scale: [1, 1.28, 1] } : { scale: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className={`grid h-10 w-10 place-items-center overflow-hidden rounded-full transition-colors active:scale-95 ${
        added ? 'bg-sage text-cream' : 'bg-caramel text-espresso hover:bg-cream'
      }`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {added ? (
          <motion.span
            key="check"
            initial={{ scale: 0, rotate: -30 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0 }}
            transition={{ duration: 0.2 }}
          >
            <Check className="h-5 w-5" strokeWidth={2.4} />
          </motion.span>
        ) : (
          <motion.span key="cart" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
            <ShoppingCart className="h-4.5 w-4.5" strokeWidth={1.9} />
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  )
}
