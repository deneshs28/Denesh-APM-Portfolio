"use client"

import { useEffect, useRef, useState, type MouseEvent } from "react"
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion"
import {
  ArrowRight,
  Award,
  Building2,
  Clock,
  Download,
  type LucideIcon,
} from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const proofItems: { label: string; Icon: LucideIcon }[] = [
  { label: "3.5+ Years Experience", Icon: Clock },
  { label: "DIOnce AI", Icon: Building2 },
  { label: "Top Fellow, NextLeap PM Fellowship", Icon: Award },
]

const roles = ["Agentic AI Products", "CX Automation", "AI-Powered ATS"]

function OrbitalMotif({ shouldReduceMotion }: { shouldReduceMotion: boolean | null }) {
  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 400 400"
      className="pointer-events-none absolute left-1/2 top-1/2 -z-[1] h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 sm:h-[44rem] sm:w-[44rem]"
      animate={shouldReduceMotion ? undefined : { rotate: 360 }}
      transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
    >
      <circle
        cx="200"
        cy="200"
        r="120"
        fill="none"
        stroke="white"
        strokeOpacity="0.13"
        strokeWidth="1"
        strokeDasharray="2 7"
      />
      <circle
        cx="200"
        cy="200"
        r="170"
        fill="none"
        stroke="white"
        strokeOpacity="0.1"
        strokeWidth="1"
        strokeDasharray="1 9"
      />
      <circle
        cx="200"
        cy="200"
        r="195"
        fill="none"
        stroke="white"
        strokeOpacity="0.07"
        strokeWidth="1"
        strokeDasharray="3 6"
      />
      <circle cx="320" cy="200" r="3" fill="white" fillOpacity="0.3" />
      <circle cx="140" cy="304" r="3" fill="white" fillOpacity="0.25" />
      <circle cx="140" cy="96" r="2.5" fill="white" fillOpacity="0.2" />
      <circle cx="285" cy="347" r="2.5" fill="white" fillOpacity="0.22" />
      <circle cx="30" cy="200" r="3" fill="white" fillOpacity="0.28" />
      <circle cx="285" cy="53" r="2" fill="white" fillOpacity="0.18" />
      <circle cx="349" cy="325" r="2" fill="white" fillOpacity="0.16" />
      <circle cx="17" cy="267" r="2.5" fill="white" fillOpacity="0.2" />
      <circle cx="234" cy="8" r="2" fill="white" fillOpacity="0.16" />
    </motion.svg>
  )
}

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 40, damping: 20 })
  const springY = useSpring(mouseY, { stiffness: 40, damping: 20 })
  const gridX = useTransform(springX, [-1, 1], [-10, 10])
  const gridY = useTransform(springY, [-1, 1], [-10, 10])

  function handleMouseMove(event: MouseEvent<HTMLElement>) {
    if (shouldReduceMotion) return
    const rect = event.currentTarget.getBoundingClientRect()
    mouseX.set(((event.clientX - rect.left) / rect.width) * 2 - 1)
    mouseY.set(((event.clientY - rect.top) / rect.height) * 2 - 1)
  }

  function handleMouseLeave() {
    mouseX.set(0)
    mouseY.set(0)
  }

  const [roleIndex, setRoleIndex] = useState(0)
  useEffect(() => {
    if (shouldReduceMotion) return
    const id = setInterval(() => {
      setRoleIndex((current) => (current + 1) % roles.length)
    }, 2400)
    return () => clearInterval(id)
  }, [shouldReduceMotion])

  const container: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.12,
        delayChildren: shouldReduceMotion ? 0 : 0.1,
      },
    },
  }

  const item: Variants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
    },
  }

  const proofContainer: Variants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: [0.16, 1, 0.3, 1],
        staggerChildren: shouldReduceMotion ? 0 : 0.1,
        delayChildren: 0.05,
      },
    },
  }

  const proofItem: Variants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
    },
  }

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative isolate flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center overflow-hidden px-6 py-20 sm:py-24 lg:px-8"
    >
      {/* Decorative background: local parallax grid texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <motion.div
          style={{
            x: gridX,
            y: gridY,
            maskImage:
              "radial-gradient(ellipse 80% 60% at 50% 0%, black 40%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 60% at 50% 0%, black 40%, transparent 100%)",
          }}
          className="absolute inset-[-20px] bg-[linear-gradient(to_right,var(--color-foreground)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-foreground)_1px,transparent_1px)] bg-[size:64px_64px] opacity-[0.05]"
        />
      </div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={container}
        className="relative mx-auto flex max-w-4xl flex-col items-center text-center"
      >
        <OrbitalMotif shouldReduceMotion={shouldReduceMotion} />

        <div className="relative w-full overflow-hidden rounded-3xl border border-border/60 bg-background/40 p-10 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.6)] backdrop-blur-xl sm:p-16">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-foreground/[0.06] via-transparent to-transparent" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"
          />

          <div className="relative flex flex-col items-center gap-8 sm:gap-10">
            <motion.div variants={item}>
              <span className="inline-flex max-w-[85vw] items-center gap-2 whitespace-normal rounded-full border border-border/60 bg-background/60 px-4 py-1.5 text-center text-xs font-medium leading-relaxed text-muted-foreground backdrop-blur sm:max-w-none">
                <span className="relative flex size-2 flex-none">
                  {!shouldReduceMotion && (
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  )}
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                </span>
                Available for Associate Product Manager roles
              </span>
            </motion.div>

            <motion.div
              variants={item}
              className="flex flex-col items-center gap-2"
            >
              <span className="font-mono text-[0.65rem] uppercase tracking-[0.25em] text-muted-foreground/70">
                Associate Product Manager
              </span>
              <div className="flex flex-col items-center gap-1.5">
                <div className="relative flex h-6 items-center overflow-hidden sm:h-7">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={roles[roleIndex]}
                      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -10 }}
                      transition={{ duration: 0.45, ease: "easeInOut" }}
                      className="block font-mono text-xs font-medium uppercase tracking-[0.25em] text-foreground/80 sm:text-sm"
                    >
                      {roles[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <div className="h-px w-8 overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={roles[roleIndex]}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      exit={{ scaleX: 0 }}
                      transition={{
                        duration: 0.35,
                        delay: shouldReduceMotion ? 0 : 0.15,
                        ease: "easeOut",
                      }}
                      className="block h-px w-8 origin-left bg-foreground/40"
                    />
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>

            <motion.h1
              variants={item}
              className="bg-gradient-to-r from-indigo-300 via-cyan-200 to-cyan-300 bg-clip-text text-5xl font-bold tracking-tight text-transparent sm:text-7xl lg:text-8xl"
            >
              Denesh S
            </motion.h1>

            <motion.p
              variants={item}
              className="max-w-2xl text-balance text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              I build agentic AI products end to end, from a voice-first CX
              automation platform to an AI-powered recruiting system,
              working directly with founders from spec to launch.
            </motion.p>

            <motion.div
              variants={proofContainer}
              className="flex flex-wrap items-center justify-center gap-3 pt-4"
            >
              {proofItems.map(({ label, Icon }) => (
                <motion.span
                  key={label}
                  variants={proofItem}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border/50 bg-background/50 px-4 py-2 text-xs font-medium text-foreground/80 backdrop-blur"
                >
                  <Icon className="size-3.5 text-foreground/60" strokeWidth={1.75} />
                  {label}
                </motion.span>
              ))}
            </motion.div>

            <motion.div
              variants={item}
              className="flex w-full flex-col gap-3 pt-6 sm:w-auto sm:flex-row sm:justify-center"
            >
              <div className="group/primary relative w-full sm:w-auto">
                <div
                  aria-hidden="true"
                  className="absolute -inset-2 rounded-full bg-white/25 opacity-0 blur-xl transition-opacity duration-300 group-hover/primary:opacity-100"
                />
                <motion.a
                  href="#work"
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : { scale: 1.03, filter: "brightness(1.1)" }
                  }
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "group relative h-11 w-full gap-2 rounded-full px-6 text-sm sm:w-auto"
                  )}
                >
                  View My Work
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </motion.a>
              </div>
              <motion.a
                href="/Denesh_S_APM_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : { scale: 1.03, filter: "brightness(1.15)" }
                }
                whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-11 w-full gap-2 rounded-full border-border/60 bg-background/50 px-6 text-sm backdrop-blur sm:w-auto"
                )}
              >
                <Download className="size-4" />
                Download Resume
              </motion.a>
            </motion.div>
          </div>
        </div>
      </motion.div>

      <motion.a
        href="#work"
        aria-label="Scroll to work section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: shouldReduceMotion ? 0 : 1 }}
        className="absolute inset-x-0 bottom-6 z-10 mx-auto flex w-fit flex-col items-center gap-2 text-muted-foreground/70 transition-colors hover:text-foreground sm:bottom-10"
      >
        <motion.span
          animate={shouldReduceMotion ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-10 w-6 items-start justify-center rounded-full border border-border/60 p-1.5"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-foreground/60" />
        </motion.span>
        <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em]">
          Scroll
        </span>
      </motion.a>
    </section>
  )
}
