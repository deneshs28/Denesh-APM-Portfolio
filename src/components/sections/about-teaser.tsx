"use client"

import { motion, useReducedMotion, type Variants } from "framer-motion"
import { ArrowRight } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function AboutTeaser() {
  const shouldReduceMotion = useReducedMotion()

  const container: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.15,
        delayChildren: shouldReduceMotion ? 0 : 0.1,
      },
    },
  }

  const item: Variants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  }

  return (
    <section id="about" className="relative px-6 py-28 sm:py-32 lg:px-8">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        variants={container}
        className="mx-auto flex max-w-3xl flex-col items-center gap-8 text-center"
      >
        <motion.p
          variants={item}
          className="text-balance text-2xl font-medium leading-snug tracking-tight text-foreground sm:text-3xl lg:text-4xl"
        >
          &ldquo;From UI/UX design to building agentic AI products, I care
          about the moment a system meets a real user.&rdquo;
        </motion.p>
        <motion.div variants={item}>
          <a
            href="/about"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "group gap-2 rounded-full border-border/60 bg-background/50 px-6 backdrop-blur"
            )}
          >
            Read More About Me
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}
