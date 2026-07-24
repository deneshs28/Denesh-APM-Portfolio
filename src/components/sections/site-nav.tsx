"use client"

import { useEffect, useState } from "react"

import { cn } from "@/lib/utils"

const navLinks = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
]

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-colors duration-300",
        scrolled
          ? "border-border/60 bg-background/70 backdrop-blur-xl"
          : "border-transparent bg-transparent"
      )}
    >
      <nav className="relative mx-auto flex h-16 max-w-6xl items-center justify-between px-6 lg:px-8">
        <a
          href="/"
          className="flex size-9 items-center justify-center rounded-full border border-border/60 bg-background/60 font-mono text-sm font-semibold text-foreground backdrop-blur"
        >
          DS
        </a>
        <ul className="flex items-center gap-6 text-sm font-medium text-muted-foreground sm:gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
