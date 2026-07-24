"use client"

import { motion, useReducedMotion, type Variants } from "framer-motion"
import { Bot, Layers, Workflow, type LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"

type SkillCategory = {
  label: string
  Icon: LucideIcon
  glow: string
  skills: string[]
}

const categories: SkillCategory[] = [
  {
    label: "AI & Product",
    Icon: Bot,
    glow: "from-indigo-500/40 to-cyan-400/20",
    skills: [
      "Agentic AI Product Design",
      "LLM Product Management",
      "Prompt Engineering",
      "RAG Systems",
      "AI Guardrails/Evals",
      "PRD & API Contract Writing",
      "Product Discovery",
      "Feature Prioritization",
      "System Design Fundamentals",
    ],
  },
  {
    label: "Tools",
    Icon: Layers,
    glow: "from-amber-500/40 to-orange-400/20",
    skills: [
      "Claude",
      "Claude Code",
      "ChatGPT",
      "Cursor",
      "Lovable.dev",
      "Figma",
      "Whimsical",
      "Adobe XD",
      "Framer",
      "Jira",
      "Zoho Projects",
      "Notion",
      "SQL",
    ],
  },
  {
    label: "Methods",
    Icon: Workflow,
    glow: "from-emerald-500/40 to-teal-400/20",
    skills: [
      "Agile",
      "User Research",
      "Usability Testing",
      "Competitor Research",
      "A/B Testing",
      "Design Thinking",
      "Stakeholder Management",
      "Team Management",
      "Cross-Functional Leadership",
    ],
  },
]

function SkillCard({
  category,
  variants,
}: {
  category: SkillCategory
  variants: Variants
}) {
  const { label, Icon, glow, skills } = category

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
      <div className="relative flex h-full flex-col gap-5 rounded-3xl border border-border/60 bg-background/40 p-6 backdrop-blur-xl transition-colors duration-300 group-hover:border-border sm:p-8">
        <span className="flex size-11 items-center justify-center rounded-xl border border-border/60 bg-background/60">
          <Icon className="size-5 text-foreground/80" strokeWidth={1.5} />
        </span>
        <h3 className="text-lg font-semibold tracking-tight text-foreground">
          {label}
        </h3>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-border/50 bg-background/50 px-3 py-1.5 text-xs font-medium text-muted-foreground"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export function SkillsSection() {
  const shouldReduceMotion = useReducedMotion()

  const container: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: shouldReduceMotion ? 0 : 0.12 },
    },
  }

  const item: Variants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 28,
      scale: shouldReduceMotion ? 1 : 0.98,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
    },
  }

  return (
    <section aria-label="Skills" className="relative px-6 py-28 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground/70">
            Capabilities
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            What I bring to the table
          </h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={container}
          className="mt-14 grid grid-cols-1 gap-6 sm:mt-16 sm:grid-cols-3"
        >
          {categories.map((category) => (
            <SkillCard key={category.label} category={category} variants={item} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
