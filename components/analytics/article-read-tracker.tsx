"use client"

import * as React from "react"

import { trackEvent } from "@/lib/analytics"

interface ArticleReadTrackerProps {
  slug: string
  title: string
  category: string
}

const MILESTONES = [25, 50, 75, 100] as const

export function ArticleReadTracker({
  slug,
  title,
  category,
}: ArticleReadTrackerProps) {
  const reachedRef = React.useRef<Set<number>>(new Set())

  React.useEffect(() => {
    reachedRef.current = new Set()

    function handleScroll() {
      const doc = document.documentElement
      const scrollTop = window.scrollY || doc.scrollTop
      const scrollable = doc.scrollHeight - window.innerHeight
      if (scrollable <= 0) return

      const percent = Math.min(100, Math.round((scrollTop / scrollable) * 100))

      for (const milestone of MILESTONES) {
        if (percent >= milestone && !reachedRef.current.has(milestone)) {
          reachedRef.current.add(milestone)
          trackEvent("article_read_milestone", {
            slug,
            title,
            category,
            depth_percent: milestone,
          })
        }
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [slug, title, category])

  return null
}
