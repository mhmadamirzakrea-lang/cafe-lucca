import { motion } from 'framer-motion'

/**
 * Reveal — fade/slide-in-on-scroll wrapper used by every section.
 * Respects prefers-reduced-motion (Framer Motion honors it globally when the
 * MotionConfig reducedMotion is set; we also keep offsets small).
 *
 * @param {number} delay    stagger delay in seconds
 * @param {number} y        starting vertical offset in px
 * @param {string} as       element tag (default 'div')
 */
export default function Reveal({
  children,
  delay = 0,
  y = 28,
  as = 'div',
  className = '',
  once = true,
  amount = 0.25,
  ...rest
}) {
  const MotionTag = motion[as] || motion.div
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}
