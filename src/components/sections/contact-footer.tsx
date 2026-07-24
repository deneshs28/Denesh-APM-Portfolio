"use client"

import { motion, useReducedMotion, type Variants } from "framer-motion"
import { ArrowUpRight, Mail } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const EMAIL = "deneshdinu28@gmail.com"
const LINKEDIN_URL = "https://www.linkedin.com/in/denesh-s-330740222/"

export function ContactFooter() {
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
    <section id="contact" className="relative px-6 pt-28 sm:pt-32 lg:px-8">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        variants={container}
        className="mx-auto flex max-w-3xl flex-col items-center gap-8 text-center"
      >
        <motion.h2
          variants={item}
          className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl"
        >
          Let&apos;s build something.
        </motion.h2>
        <motion.div
          variants={item}
          className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:justify-center"
        >
          <a
            href={`mailto:${EMAIL}`}
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-11 w-full gap-2 rounded-full px-6 text-sm sm:w-auto"
            )}
          >
            <Mail className="size-4" />
            {EMAIL}
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "group h-11 w-full gap-2 rounded-full border-border/60 bg-background/50 px-6 text-sm backdrop-blur sm:w-auto"
            )}
          >
            LinkedIn
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </motion.div>
      </motion.div>

      <div className="mx-auto mt-24 max-w-6xl border-t border-border/60 py-8 text-center text-xs text-muted-foreground sm:mt-28">
        Designed and built by Denesh S.
      </div>
    </section>
  )
}
