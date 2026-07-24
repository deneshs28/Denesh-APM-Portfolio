"use client"

import { motion, useReducedMotion } from "framer-motion"

type Experience = {
  role: string
  company: string
  location: string
  period: string
  description: string
}

const experience: Experience[] = [
  {
    role: "Associate Product Manager",
    company: "DIOnce AI",
    location: "Bengaluru, India",
    period: "Dec 2025 – Present",
    description:
      "Own end-to-end product for two agentic AI platforms, reporting directly to the CTO and CEO.",
  },
  {
    role: "UI/UX Designer",
    company: "Fourty Fourty",
    location: "Remote",
    period: "Jun 2024 – Aug 2025",
    description:
      "Designed AR/VR training interfaces, improving user engagement by ~15%.",
  },
  {
    role: "UI/UX Designer",
    company: "Simulanis Solutions",
    location: "Noida, India",
    period: "Aug 2023 – May 2024",
    description:
      "Optimized AR/VR learning interfaces, increasing task completion by ~20%.",
  },
  {
    role: "UI/UX Designer",
    company: "AdMagneto Media",
    location: "Noida, India",
    period: "Jan 2023 – Jul 2023",
    description: "Client-facing design work across web interfaces and prototypes.",
  },
]

export function ExperienceSection() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="experience" className="relative px-6 py-28 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground/70">
            Experience
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Where I&apos;ve built
          </h2>
        </motion.div>

        <div className="relative mt-16">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[7px] top-2 w-px bg-border/60 sm:left-[9px]"
          />
          <ol className="space-y-10 sm:space-y-12">
            {experience.map((exp, index) => (
              <motion.li
                key={`${exp.company}-${exp.role}`}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{
                  duration: 0.5,
                  ease: [0.16, 1, 0.3, 1],
                  delay: shouldReduceMotion ? 0 : index * 0.05,
                }}
                className="relative flex gap-6 sm:gap-8"
              >
                <span className="relative z-10 mt-1.5 flex h-4 w-4 flex-none items-center justify-center sm:h-[1.125rem] sm:w-[1.125rem]">
                  <span className="h-2.5 w-2.5 rounded-full bg-foreground ring-4 ring-background sm:h-3 sm:w-3" />
                </span>
                <div className="flex-1 pb-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-base font-semibold text-foreground sm:text-lg">
                      {exp.role}
                    </h3>
                    <span className="font-mono text-xs text-muted-foreground">
                      {exp.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-muted-foreground/90">
                    {exp.company}
                    <span className="text-muted-foreground/60"> · {exp.location}</span>
                  </p>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
                    {exp.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
