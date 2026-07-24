"use client"

import { motion, useReducedMotion, type Variants } from "framer-motion"

export function PageSection({
  eyebrow,
  title,
  className,
  children,
}: {
  eyebrow: string
  title: string
  className?: string
  children: React.ReactNode
}) {
  const shouldReduceMotion = useReducedMotion()

  const container: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.12,
        delayChildren: shouldReduceMotion ? 0 : 0.05,
      },
    },
  }

  const item: Variants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
    },
  }

  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      variants={container}
      className={
        className ?? "mx-auto max-w-4xl px-6 py-14 sm:py-16 lg:px-8"
      }
    >
      <motion.div variants={item} className="mb-8 sm:mb-10">
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground/70">
          {eyebrow}
        </span>
        <h2 className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {title}
        </h2>
      </motion.div>
      <motion.div variants={item}>{children}</motion.div>
    </motion.section>
  )
}
