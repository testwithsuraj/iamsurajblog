"use client"

import * as React from "react"
import { Code2, Cpu, Layers, Wrench } from "lucide-react"

import { HERO_CONFIG } from "@/config/blog"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"

const WORD_ICONS = {
  code: Code2,
  layers: Layers,
  cpu: Cpu,
  wrench: Wrench,
} as const

export function HeroSection() {
  const [activeIndex, setActiveIndex] = React.useState(0)

  React.useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    if (prefersReducedMotion) return

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_CONFIG.rotatingWords.length)
    }, 1500)

    return () => window.clearInterval(timer)
  }, [])

  const current = HERO_CONFIG.rotatingWords[activeIndex]
  const Icon = WORD_ICONS[current.icon]

  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center pt-10 pb-6 text-center sm:pt-14 sm:pb-8">
      {/* Animated badge above heading */}
      <Badge
        variant="outline"
        className="mb-5 gap-2 rounded-full border-primary/30 bg-primary/10 px-3.5 py-1 font-mono text-[11px] font-medium text-primary transition-colors duration-200 hover:border-primary/50 hover:bg-primary/15"
      >
        <span className="relative flex size-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
          <span className="relative inline-flex size-2 rounded-full bg-primary" />
        </span>
        <span>{HERO_CONFIG.badge}</span>
      </Badge>

      {/* Centered heading with rotating colored keyword, icon & shimmer */}
      <h1 className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 pb-1 font-heading text-3xl leading-[1.25] font-bold tracking-[-0.01em] text-foreground sm:text-5xl">
        <span>{HERO_CONFIG.titlePrefix}</span>
        <span
          key={current.word}
          className="inline-flex items-center gap-2 animate-in fade-in slide-in-from-bottom-2 duration-300"
        >
          <Icon className={cn("size-7 shrink-0 sm:size-9", current.iconClass)} />
          <span
            className={cn(
              "bg-gradient-to-r bg-[length:200%_100%] bg-clip-text pb-1 text-transparent animate-[text-shimmer_2.4s_linear_infinite] motion-reduce:animate-none",
              current.textClass
            )}
          >
            {current.word}
          </span>
        </span>
      </h1>

      <p className="mt-2 max-w-lg text-balance text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
        {HERO_CONFIG.description}
      </p>
    </section>
  )
}
