"use client"

import { motion, useReducedMotion, type Variants } from "framer-motion"
import { ArrowLeft, ArrowRight, Award, GraduationCap } from "lucide-react"

import { GlassCard } from "@/components/glass-card"
import { PageSection } from "@/components/page-section"

const education = [
  {
    title: "NextLeap Product Management Fellowship",
    subtitle: "Top Fellow",
    period: "Feb 2025 – May 2025",
  },
  {
    title: "B.E. Mechanical Engineering",
    subtitle: "Prathyusha Engineering College",
    period: "Aug 2018 – Jun 2022",
  },
]

const certifications = [
  {
    title: "Product Manager Fellowship",
    subtitle: "NextLeap",
    period: "May 2025",
  },
  {
    title: "Product Management 101",
    subtitle: "Simplilearn",
    period: null,
  },
]

const earlyProjects = [
  {
    title: "Pine Labs Credit+: Teardown",
    description:
      "An independent fintech teardown mapping the Account Aggregator ecosystem behind Pine Labs' consumer credit product.",
    href: "/work/pine-labs-credit-plus",
  },
  {
    title: "Learn AI: EdTech Product Design",
    description:
      "End-to-end product design for an AI-powered learning platform, from market sizing through a phased GTM roadmap.",
    href: "/work/learn-ai",
  },
  {
    title: "Nobero: E-commerce Teardown",
    description:
      "A hypothesis-led UX teardown of Nobero's D2C athleisure experience, looking at product discovery and post-purchase engagement.",
    href: "/work/nobero",
  },
  {
    title: "Flipkart: Post-Purchase Experience",
    description:
      "A research-driven redesign of the post-purchase experience for high-value electronics orders, prioritized with RICE scoring.",
    href: "/work/flipkart-post-purchase",
  },
]

export function AboutPageContent() {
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
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Back to Home
          </a>
        </motion.div>

        <motion.span
          variants={item}
          className="mt-8 block font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground/70"
        >
          About
        </motion.span>
        <motion.h1
          variants={item}
          className="mt-3 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
        >
          Usability-first, from pixels to platforms.
        </motion.h1>
      </motion.div>

      {/* Narrative */}
      <PageSection eyebrow="My Journey" title="How I got here">
        <div className="space-y-4">
          <p className="text-base leading-relaxed text-muted-foreground">
            I started my career as a UI/UX designer, pushing pixels, running
            usability sessions, and learning firsthand how a single confusing
            screen can undo months of good engineering. That instinct,
            starting from what a real person experiences rather than just
            what a system technically does, has stayed with me ever since.
          </p>
          <p className="text-base leading-relaxed text-muted-foreground">
            The move into product management happened through the NextLeap
            Product Management Fellowship, where I graduated as a Top Fellow.
            It gave me the language and frameworks to turn that design
            instinct into product decisions: prioritization, metrics, and
            cross-functional ownership.
          </p>
          <p className="text-base leading-relaxed text-muted-foreground">
            Today, as an Associate Product Manager at DIOnce AI, I own two
            agentic AI platforms end to end. What I care about hasn&apos;t
            changed, it&apos;s just aimed at harder problems now. AI products
            fail in ways that don&apos;t show up in a spec: a guardrail
            that&apos;s too rigid, a call that feels robotic, a candidate who
            gets scored out for the wrong reason. Usability-first thinking is
            what catches those failures before a real user does.
          </p>
        </div>
      </PageSection>

      {/* Education */}
      <PageSection eyebrow="Background" title="Education">
        <div className="grid gap-6 sm:grid-cols-2">
          {education.map((entry) => (
            <GlassCard key={entry.title} className="flex flex-col gap-3">
              <GraduationCap className="size-6 text-foreground/80" strokeWidth={1.5} />
              <h3 className="text-base font-semibold text-foreground">
                {entry.title}
              </h3>
              <p className="text-sm text-muted-foreground">{entry.subtitle}</p>
              <span className="font-mono text-xs text-muted-foreground/70">
                {entry.period}
              </span>
            </GlassCard>
          ))}
        </div>
      </PageSection>

      {/* Certifications */}
      <PageSection eyebrow="Background" title="Certifications">
        <div className="grid gap-6 sm:grid-cols-2">
          {certifications.map((entry) => (
            <GlassCard key={entry.title} className="flex flex-col gap-3">
              <Award className="size-6 text-foreground/80" strokeWidth={1.5} />
              <h3 className="text-base font-semibold text-foreground">
                {entry.title}
              </h3>
              <p className="text-sm text-muted-foreground">{entry.subtitle}</p>
              {entry.period && (
                <span className="font-mono text-xs text-muted-foreground/70">
                  {entry.period}
                </span>
              )}
            </GlassCard>
          ))}
        </div>
      </PageSection>

      {/* Early Project Work */}
      <PageSection eyebrow="Before DIOnce AI" title="Early product thinking">
        <p className="mb-6 text-sm leading-relaxed text-muted-foreground/80">
          Independent teardowns and design exercises I kept doing to sharpen
          product instincts, alongside my design roles:
        </p>
        <ul className="divide-y divide-border/50 border-y border-border/50">
          {earlyProjects.map((project) => (
            <li key={project.title}>
              <a
                href={project.href}
                className="group flex items-center justify-between gap-4 py-4 transition-colors"
              >
                <span className="flex flex-col gap-1">
                  <span className="text-sm font-semibold text-foreground">
                    {project.title}
                  </span>
                  <span className="text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </span>
                </span>
                <ArrowRight className="size-4 flex-none text-muted-foreground/50 transition-transform group-hover:translate-x-0.5 group-hover:text-foreground" />
              </a>
            </li>
          ))}
        </ul>
      </PageSection>
    </main>
  )
}
