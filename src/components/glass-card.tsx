import { cn } from "@/lib/utils"

export function GlassCard({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border/60 bg-background/40 p-6 backdrop-blur-xl",
        className
      )}
    >
      {children}
    </div>
  )
}
