"use client"

import {
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion"
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Camera,
  CheckCircle2,
  ClipboardList,
  DoorOpen,
  Eye,
  Gauge,
  Landmark,
  Lock,
  MessageSquare,
  Network,
  PhoneIncoming,
  PhoneOutgoing,
  Repeat,
  Route,
  ScanLine,
  ShieldCheck,
  Shirt,
  ShoppingBag,
  Smartphone,
  User,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react"

import { GlassCard } from "@/components/glass-card"
import { PageSection } from "@/components/page-section"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { FlowDiagram, type FlowStep } from "@/components/case-study/flow-diagram"

const iconMap = {
  PhoneOutgoing,
  PhoneIncoming,
  ShieldCheck,
  MessageSquare,
  Users,
  Gauge,
  Lock,
  Network,
  Landmark,
  User,
  Smartphone,
  ClipboardList,
  ShoppingBag,
  Eye,
  Zap,
  Repeat,
  Route,
  BookOpen,
  Award,
  Briefcase,
  Camera,
  ScanLine,
  DoorOpen,
  Shirt,
} satisfies Record<string, LucideIcon>

export type CaseStudyIconKey = keyof typeof iconMap

export type Persona = {
  icon: CaseStudyIconKey
  title: string
  description: string
}

export type Feature = {
  icon: CaseStudyIconKey
  title: string
  description: string
  details?: string[]
}

export type MetricGroup = {
  label: string
  items: string[]
}

export type CaseStudyContent = {
  title: string
  role: string
  note: string
  problem: string[]
  personasIntro: string
  personas: Persona[]
  solution: string[]
  flowDiagram?: FlowStep[]
  features: Feature[]
  metrics: {
    northStar?: string
    groups: MetricGroup[]
    note?: string
  }
  myRole: string[]
  conclusion: string
}

function useMotionPrefs() {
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

  return { shouldReduceMotion, container, item }
}

export function CaseStudyPage({ content }: { content: CaseStudyContent }) {
  const { container, item } = useMotionPrefs()

  return (
    <main className="relative">
      {/* Header */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={container}
        className="mx-auto max-w-4xl px-6 pb-4 pt-16 sm:pt-20 lg:px-8"
      >
        <motion.div variants={item}>
          <a
            href="/#work"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Back to Work
          </a>
        </motion.div>

        <motion.span
          variants={item}
          className="mt-8 block font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground/70"
        >
          Case Study
        </motion.span>
        <motion.h1
          variants={item}
          className="mt-3 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
        >
          {content.title}
        </motion.h1>
        <motion.p
          variants={item}
          className="mt-4 text-sm font-medium uppercase tracking-[0.15em] text-muted-foreground/80 sm:text-base"
        >
          {content.role}
        </motion.p>
        <motion.p
          variants={item}
          className="mt-6 max-w-2xl text-xs leading-relaxed text-muted-foreground/70 sm:text-sm"
        >
          {content.note}
        </motion.p>
      </motion.div>

      {/* The Problem */}
      <PageSection eyebrow="The Problem" title="Why this needed to exist">
        <div className="space-y-4">
          {content.problem.map((paragraph) => (
            <p
              key={paragraph}
              className="text-base leading-relaxed text-muted-foreground"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </PageSection>

      {/* Who It's For */}
      <PageSection eyebrow="Who It's For" title="The people behind the personas">
        <p className="mb-6 text-base leading-relaxed text-muted-foreground">
          {content.personasIntro}
        </p>
        <div
          className={cn(
            "grid gap-6",
            content.personas.length > 1
              ? "sm:grid-cols-2"
              : "mx-auto sm:max-w-xl"
          )}
        >
          {content.personas.map((persona) => {
            const Icon = iconMap[persona.icon]
            return (
              <GlassCard key={persona.title} className="flex flex-col gap-3">
                <Icon className="size-6 text-foreground/80" strokeWidth={1.5} />
                <h3 className="text-lg font-semibold text-foreground">
                  {persona.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {persona.description}
                </p>
              </GlassCard>
            )
          })}
        </div>
      </PageSection>

      {/* The Solution */}
      <PageSection eyebrow="The Solution" title="How it works">
        <div className="space-y-4">
          {content.solution.map((paragraph) => (
            <p
              key={paragraph}
              className="text-base leading-relaxed text-muted-foreground"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </PageSection>

      {/* How It Works: flow diagram */}
      {content.flowDiagram && content.flowDiagram.length > 0 && (
        <PageSection
          eyebrow="How It Works"
          title="Step by step"
          className="mx-auto max-w-5xl px-6 py-14 sm:py-16 lg:px-8"
        >
          <FlowDiagram steps={content.flowDiagram} />
        </PageSection>
      )}

      {/* Key Features */}
      <PageSection eyebrow="Key Features" title="What makes it work">
        <div className="space-y-6">
          {content.features.map((feature) => {
            const Icon = iconMap[feature.icon]
            return (
              <GlassCard key={feature.title} className="sm:p-8">
                <div className="flex items-start gap-4">
                  <span className="flex size-11 flex-none items-center justify-center rounded-xl border border-border/60 bg-background/60">
                    <Icon className="size-5 text-foreground/80" strokeWidth={1.5} />
                  </span>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-foreground sm:text-xl">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {feature.description}
                    </p>
                    {feature.details && feature.details.length > 0 && (
                      <ul className="mt-4 space-y-2">
                        {feature.details.map((detail) => (
                          <li
                            key={detail}
                            className="flex items-start gap-2 text-sm text-muted-foreground"
                          >
                            <CheckCircle2 className="mt-0.5 size-4 flex-none text-foreground/50" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </GlassCard>
            )
          })}
        </div>
      </PageSection>

      {/* Metrics */}
      <PageSection eyebrow="Success Metrics" title="Target Metrics">
        {content.metrics.note && (
          <p className="mb-8 max-w-2xl text-sm text-muted-foreground/80">
            {content.metrics.note}
          </p>
        )}

        {content.metrics.northStar && (
          <GlassCard className="mb-6 border-border bg-background/60">
            <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground/70">
              North Star Metric
            </span>
            <p className="mt-2 text-lg font-semibold text-foreground sm:text-xl">
              {content.metrics.northStar}
            </p>
          </GlassCard>
        )}

        <div
          className={cn(
            "grid gap-6",
            content.metrics.groups.length > 1 ? "sm:grid-cols-2" : ""
          )}
        >
          {content.metrics.groups.map((group) => (
            <GlassCard key={group.label}>
              <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground/70">
                {group.label}
              </span>
              <ul className="mt-3 space-y-2">
                {group.items.map((metric) => (
                  <li
                    key={metric}
                    className="text-sm leading-relaxed text-muted-foreground"
                  >
                    {metric}
                  </li>
                ))}
              </ul>
            </GlassCard>
          ))}
        </div>
      </PageSection>

      {/* My Role */}
      <PageSection eyebrow="My Role" title="What I owned">
        <ul className="space-y-3">
          {content.myRole.map((responsibility) => (
            <li
              key={responsibility}
              className="flex items-start gap-3 text-base leading-relaxed text-muted-foreground"
            >
              <CheckCircle2 className="mt-0.5 size-5 flex-none text-foreground/50" />
              <span>{responsibility}</span>
            </li>
          ))}
        </ul>
      </PageSection>

      {/* Conclusion */}
      <ConclusionSection conclusion={content.conclusion} />
    </main>
  )
}

function ConclusionSection({ conclusion }: { conclusion: string }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.section
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto max-w-3xl border-t border-border/60 px-6 py-16 text-center sm:py-20 lg:px-8"
    >
      <p className="text-lg leading-relaxed text-foreground/90 sm:text-xl">
        {conclusion}
      </p>
      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <a
          href="/#work"
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "gap-2 rounded-full border-border/60 bg-background/50 px-6 backdrop-blur"
          )}
        >
          <ArrowLeft className="size-4" />
          More Work
        </a>
        <a
          href="/#contact"
          className={cn(
            buttonVariants({ size: "lg" }),
            "group gap-2 rounded-full px-6"
          )}
        >
          Get in Touch
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </a>
      </div>
    </motion.section>
  )
}
