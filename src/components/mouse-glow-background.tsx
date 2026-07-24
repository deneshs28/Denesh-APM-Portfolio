"use client"

import { useEffect } from "react"
import { motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion"

const GLOW_SIZE = 704 // px, matches h-[44rem]/w-[44rem] at default root font-size

export function MouseGlowBackground() {
  const shouldReduceMotion = useReducedMotion()

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  useEffect(() => {
    mouseX.set(window.innerWidth / 2)
    mouseY.set(window.innerHeight / 2)

    if (shouldReduceMotion) return

    function handleMouseMove(event: MouseEvent) {
      mouseX.set(event.clientX)
      mouseY.set(event.clientY)
    }
    window.addEventListener("mousemove", handleMouseMove, { passive: true })
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [shouldReduceMotion, mouseX, mouseY])

  const x = useTransform(mouseX, (value) => value - GLOW_SIZE / 2)
  const y = useTransform(mouseY, (value) => value - GLOW_SIZE / 2)

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-40 overflow-hidden"
    >
      <motion.div
        style={{ x, y }}
        className="absolute left-0 top-0 h-[44rem] w-[44rem] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.10)_0%,rgba(255,255,255,0.04)_40%,transparent_70%)]"
      />
    </div>
  )
}
