"use client"

import { ArrowDown, ArrowRight } from "lucide-react"
import { motion, useReducedMotion, type Variants } from "framer-motion"

export type FlowStep = {
  title: string
  subtitle?: string
}

export function FlowDiagram({ steps }: { steps: FlowStep[] }) {
  const shouldReduceMotion = useReducedMotion()

  const container: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: shouldReduceMotion ? 0 : 0.15 },
    },
  }

  const item: Variants = {
    hidden: { opacity: 0, x: shouldReduceMotion ? 0 : -16 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
    },
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={container}
      className="flex flex-col items-stretch sm:flex-row sm:flex-wrap sm:items-center"
    >
      {steps.map((step, index) => (
        <div key={step.title} className="flex flex-col items-center sm:flex-row">
          <motion.div
            variants={item}
            className="flex min-h-24 w-full flex-col items-center justify-center gap-1 rounded-2xl border border-border/60 bg-background/40 px-4 py-4 text-center backdrop-blur-xl sm:w-44"
          >
            <span className="text-sm font-semibold text-foreground">
              {step.title}
            </span>
            {step.subtitle && (
              <span className="font-mono text-[0.65rem] uppercase tracking-wide text-muted-foreground/70">
                {step.subtitle}
              </span>
            )}
          </motion.div>
          {index < steps.length - 1 && (
            <motion.div
              variants={item}
              aria-hidden="true"
              className="flex items-center justify-center py-2 sm:px-2 sm:py-0"
            >
              <ArrowDown className="size-4 text-muted-foreground/50 sm:hidden" />
              <ArrowRight className="hidden size-4 text-muted-foreground/50 sm:block" />
            </motion.div>
          )}
        </div>
      ))}
    </motion.div>
  )
}
