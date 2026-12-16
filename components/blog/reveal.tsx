"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface RevealProps extends React.HTMLAttributes<HTMLDivElement> {
  delayMs?: number
  yOffset?: number
  once?: boolean
  waitForScroll?: boolean
}

export function Reveal({
  children,
  className,
  delayMs = 0,
  yOffset = 32,
  once = true,
  waitForScroll = false,
  style,
  ...props
}: RevealProps) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [visible, setVisible] = React.useState(false)

  React.useEffect(() => {
    const node = ref.current
    if (!node) return

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    if (prefersReducedMotion) {
      const frame = requestAnimationFrame(() => setVisible(true))
      return () => cancelAnimationFrame(frame)
    }

    let revealed = false
    let userHasScrolled = !waitForScroll

    const checkAndReveal = () => {
      if (revealed || !userHasScrolled) return

      const rect = node.getBoundingClientRect()
      const viewportHeight =
        window.innerHeight || document.documentElement.clientHeight
      if (viewportHeight === 0 || rect.height === 0) return

      const visibleTop = Math.max(rect.top, 0)
      const visibleBottom = Math.min(rect.bottom, viewportHeight)
      const visibleHeight = Math.max(0, visibleBottom - visibleTop)
      const visibleRatio = visibleHeight / rect.height

      if (waitForScroll) {
        if (visibleRatio >= 0.3 && rect.top <= viewportHeight * 0.72) {
          revealed = true
          setVisible(true)
          cleanup()
        }
      } else if (visibleHeight > 0) {
        revealed = true
        setVisible(true)
        cleanup()
      }
    }

    const onScroll = () => {
      if (!userHasScrolled && window.scrollY > 120) {
        userHasScrolled = true
      }
      checkAndReveal()
    }

    const observer = new IntersectionObserver(
      () => {
        checkAndReveal()
      },
      {
        threshold: [0, 0.2, 0.3, 0.4, 0.5],
      }
    )

    function cleanup() {
      observer.disconnect()
      window.removeEventListener("scroll", onScroll)
    }

    observer.observe(node)
    if (waitForScroll) {
      window.addEventListener("scroll", onScroll, { passive: true })
    } else {
      checkAndReveal()
    }

    return cleanup
  }, [once, waitForScroll])

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform]",
        visible ? "opacity-100" : "opacity-0",
        className
      )}
      style={{
        transform: visible
          ? "translate3d(0, 0, 0)"
          : `translate3d(0, ${yOffset}px, 0)`,
        transitionDelay: `${delayMs}ms`,
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  )
}
