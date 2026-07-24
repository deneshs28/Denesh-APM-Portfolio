"use client"

import { motion, useReducedMotion, type Variants } from "framer-motion"
import {
  ArrowRight,
  BookOpen,
  ClipboardList,
  Landmark,
  Mic,
  ShoppingBag,
  Smartphone,
  type LucideIcon,
} from "lucide-react"

import { GlassCard } from "@/components/glass-card"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type Project = {
  eyebrow: string
  title: string
  description: string
  stats: string[]
  href: string
  gradient: string
  glow: string
  Icon: LucideIcon
}

const projects: Project[] = [
  {
    eyebrow: "Agentic AI · Voice + WhatsApp/SMS",
    title: "CX Automation Platform",
    description:
      "An AI voice-first CX automation platform spanning 2 live personas, with a persona-driven architecture, real-time compliance guardrails, and Copilot, a live-call assistant for human agents.",
    stats: ["2 Personas", "10+ GAAS Rules", "5 Roles"],
    href: "/work/cx-automation",
    gradient: "from-indigo-500/25 via-indigo-500/5 to-transparent",
    glow: "from-indigo-500/40 to-cyan-400/20",
    Icon: Mic,
  },
  {
    eyebrow: "Recruitment · Agentic AI",
    title: "AI-Powered ATS",
    description:
      "An AI-powered Applicant Tracking System from job requirement intake to hire decision, with AI candidate scoring and role-based workflows.",
    stats: ["4 Fit Dimensions", "100+ Features", "16 Screens"],
    href: "/work/ats",
    gradient: "from-emerald-500/25 via-emerald-500/5 to-transparent",
    glow: "from-emerald-500/40 to-teal-400/20",
    Icon: ClipboardList,
  },
]

type SecondaryProject = {
  title: string
  description: string
  href: string
  Icon: LucideIcon
}

const secondaryProjects: SecondaryProject[] = [
  {
    title: "Nobero E-commerce Teardown",
    description: "Hypothesis-led UX teardown of a D2C athleisure site.",
    href: "/work/nobero",
    Icon: ShoppingBag,
  },
  {
    title: "Pine Labs Credit+ Teardown",
    description: "Mapping a multi-actor fintech data ecosystem.",
    href: "/work/pine-labs-credit-plus",
    Icon: Landmark,
  },
  {
    title: "Learn AI Product Design",
    description: "End-to-end EdTech product design and GTM phasing.",
    href: "/work/learn-ai",
    Icon: BookOpen,
  },
  {
    title: "Flipkart Post-Purchase",
    description: "RICE-prioritized redesign for high-value orders.",
    href: "/work/flipkart-post-purchase",
    Icon: Smartphone,
  },
]

function SecondaryProjectCard({
  project,
  variants,
}: {
  project: SecondaryProject
  variants: Variants
}) {
  const { title, description, href, Icon } = project

  return (
    <motion.a
      href={href}
      variants={variants}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className="group block"
    >
      <GlassCard className="flex h-full flex-col gap-3 transition-colors duration-300 group-hover:border-border">
        <span className="flex size-9 items-center justify-center rounded-lg border border-border/60 bg-background/60">
          <Icon className="size-4 text-foreground/80" strokeWidth={1.5} />
        </span>
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        <p className="text-xs leading-relaxed text-muted-foreground">
          {description}
        </p>
        <span className="mt-auto flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors group-hover:text-foreground">
          View Case Study
          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
        </span>
      </GlassCard>
    </motion.a>
  )
}

function ProjectCard({ project, variants }: { project: Project; variants: Variants }) {
  const { eyebrow, title, description, stats, href, gradient, glow, Icon } = project

  const statNodes = stats.flatMap((stat, index) =>
    index === 0
      ? [
          <span key={stat} className="font-medium text-foreground/80">
            {stat}
          </span>,
        ]
      : [
          <span
            key={`divider-${stat}`}
            aria-hidden="true"
            className="h-3 w-px bg-border/60"
          />,
          <span key={stat} className="font-medium text-foreground/80">
            {stat}
          </span>,
        ]
  )

  return (
    <motion.div
      variants={variants}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className="group relative h-full"
    >
      <div
        aria-hidden="true"
        className={cn(
          "absolute -inset-px rounded-3xl bg-gradient-to-br opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100",
          glow
        )}
      />
      <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-border/60 bg-background/40 shadow-xl backdrop-blur-xl transition-colors duration-300 group-hover:border-border">
        <div className="relative h-48 overflow-hidden sm:h-56">
          <div className={cn("absolute inset-0 bg-gradient-to-br", gradient)} />
          <div className="absolute inset-0 bg-[linear-gradient(135deg,var(--color-foreground)_1px,transparent_1px)] bg-[size:22px_22px] opacity-[0.08]" />
          <Icon
            aria-hidden="true"
            strokeWidth={1}
            className="absolute -bottom-8 -right-8 size-36 text-foreground/10"
          />
        </div>

        <div className="flex flex-1 flex-col gap-4 p-6 sm:p-8">
          <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground/70">
            {eyebrow}
          </span>
          <h3 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            {title}
          </h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>

          <div className="mt-2 flex flex-1 items-end">
            <div className="flex flex-wrap items-center gap-3 border-t border-border/50 pt-4 text-xs sm:text-sm">
              {statNodes}
            </div>
          </div>

          <a
            href={href}
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "group/btn mt-2 w-fit gap-2 rounded-full border-border/60 bg-background/50 px-5 backdrop-blur"
            )}
          >
            View Case Study
            <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-0.5" />
          </a>
        </div>
      </div>
    </motion.div>
  )
}

export function WorkSection() {
  const shouldReduceMotion = useReducedMotion()

  const container: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: shouldReduceMotion ? 0 : 0.15 },
    },
  }

  const item: Variants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 32,
      scale: shouldReduceMotion ? 1 : 0.98,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  }

  return (
    <section id="work" className="relative px-6 py-28 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground/70">
            Selected Work
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Products I&apos;ve shipped end to end
          </h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={container}
          className="mt-14 grid grid-cols-1 gap-8 sm:mt-16 lg:grid-cols-2"
        >
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} variants={item} />
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 sm:mt-24"
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground/60">
              Early &amp; Independent Work
            </span>
            <span className="h-px flex-1 bg-border/50" />
          </div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={container}
            className="grid grid-cols-2 gap-4 sm:grid-cols-4"
          >
            {secondaryProjects.map((project) => (
              <SecondaryProjectCard
                key={project.title}
                project={project}
                variants={item}
              />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
