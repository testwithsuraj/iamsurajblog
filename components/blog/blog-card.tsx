"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { CATEGORY_BADGE_STYLES, type BlogPost } from "@/config/blog"
import { cn } from "@/lib/utils"
import { trackEvent } from "@/lib/analytics"
import { Badge } from "@/components/ui/badge"
import { Spinner } from "@/components/ui/spinner"
import {
  Card,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Reveal } from "@/components/blog/reveal"

interface BlogCardProps {
  post: BlogPost
  index?: number
  waitForScroll?: boolean
}

export function BlogCard({
  post,
  index = 0,
  waitForScroll = false,
}: BlogCardProps) {
  const [navigating, setNavigating] = React.useState(false)
  const baseDelay = waitForScroll ? 120 : 0

  return (
    <Reveal
      delayMs={baseDelay + Math.min(index * 90, 360)}
      yOffset={30}
      waitForScroll={waitForScroll}
      className="h-full"
    >
      <Link
        href={`/blog/${post.slug}`}
        onClick={() => {
          setNavigating(true)
          trackEvent("article_opened", {
            slug: post.slug,
            category: post.category,
            position: index,
          })
        }}
        className="group/card block h-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Card className="relative flex h-full flex-col justify-between gap-4 overflow-hidden rounded-xl border border-border/45 bg-transparent p-5 ring-0 transition-colors duration-300 has-data-[slot=card-footer]:pb-5 group-hover/card:border-border/80 sm:p-6 sm:has-data-[slot=card-footer]:pb-6">
          {/* Inset rounded grey-shade hover fill with equal gap on all sides */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2 rounded-lg bg-transparent transition-colors duration-300 ease-out group-hover/card:bg-muted/70 dark:group-hover/card:bg-white/[0.055]"
          />

          {/* Top: Framed image + Badge/Time + Heading + Subheading */}
          <div className="relative z-10 flex flex-col gap-4 text-left">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md border border-border/40 bg-muted/20">
              <Image
                src={post.coverImage}
                alt={post.coverAlt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 ease-out group-hover/card:scale-[1.025]"
              />
            </div>

            <CardHeader className="flex flex-col items-start gap-2.5 p-0 text-left">
              <div className="flex w-full items-center justify-between gap-2">
                <Badge
                  variant="outline"
                  className={cn(
                    "rounded-full px-2.5 py-0.5 font-mono text-[10px] tracking-wider uppercase transition-colors duration-200",
                    CATEGORY_BADGE_STYLES[post.category]
                  )}
                >
                  {post.category}
                </Badge>
                <span className="font-mono text-[11px] text-muted-foreground">
                  {post.readTime}
                </span>
              </div>

              <div className="flex flex-col gap-1.5">
                <CardTitle className="line-clamp-2 font-heading text-sm leading-snug font-semibold tracking-tight text-foreground sm:text-base">
                  {post.title}
                </CardTitle>

                <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                  {post.subtitle}
                </p>
              </div>
            </CardHeader>
          </div>

          {/* Bottom: Metadata + Mint-Teal CTA */}
          <CardFooter className="relative z-10 mt-1 flex items-center justify-between border-t border-border/40 p-0 pt-3.5">
            <span className="font-mono text-[11px] text-muted-foreground">
              {post.publishedAt}
            </span>

            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
              <span>{navigating ? "Opening" : post.ctaLabel}</span>
              {navigating ? (
                <Spinner className="size-3.5" />
              ) : (
                <ArrowRight className="size-3.5 transition-transform duration-200 ease-out group-hover/card:translate-x-1" />
              )}
            </span>
          </CardFooter>
        </Card>
      </Link>
    </Reveal>
  )
}
