import { motion, useReducedMotion } from "motion/react"

const revealVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
}

const staggerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.04 } },
}

export function Reveal({ children, className, delay = 0, as = "div" }) {
  const shouldReduceMotion = useReducedMotion()
  const Component = as === "section" ? motion.section : motion.div

  return (
    <Component
      className={className}
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={shouldReduceMotion ? undefined : revealVariants}
      transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Component>
  )
}

export function Stagger({ children, className }) {
  const shouldReduceMotion = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={shouldReduceMotion ? undefined : staggerVariants}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({ children, className }) {
  const shouldReduceMotion = useReducedMotion()
  return (
    <motion.div
      className={className}
      variants={shouldReduceMotion ? undefined : revealVariants}
      transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

