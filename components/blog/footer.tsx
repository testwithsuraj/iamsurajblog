"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowRight, Check, ShieldCheck } from "lucide-react"

import { FOOTER_CONFIG, HERO_CONFIG, SITE_CONFIG, type FooterColumn } from "@/config/blog"
import { trackEvent } from "@/lib/analytics"
import { cn } from "@/lib/utils"
import { BrandLogo } from "@/components/blog/brand-logo"
import { Reveal } from "@/components/blog/reveal"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Spinner } from "@/components/ui/spinner"

const COLUMN_HEADING_COLORS: Record<string, string> = {
  Categories: "text-emerald-600 dark:text-emerald-400",
  Legal: "text-violet-600 dark:text-violet-400",
  Connect: "text-sky-600 dark:text-sky-400",
}

function FooterLinkColumn({ column }: { column: FooterColumn }) {
  const [pill, setPill] = React.useState<{
    left: number
    top: number
    width: number
    height: number
    visible: boolean
  }>({ left: 0, top: 0, width: 0, height: 0, visible: false })

  function handleItemEnter(event: React.MouseEvent<HTMLElement>) {
    const target = event.currentTarget
    setPill({
      left: target.offsetLeft,
      top: target.offsetTop,
      width: target.offsetWidth,
      height: target.offsetHeight,
      visible: true,
    })
  }

  function handleListLeave() {
    setPill((prev) => ({ ...prev, visible: false }))
  }

  return (
    <div className="flex flex-col gap-3">
      <h3
        className={cn(
          "font-heading text-xs font-bold tracking-wider uppercase",
          COLUMN_HEADING_COLORS[column.title] ?? "text-primary"
        )}
      >
        {column.title}
      </h3>
      <ul
        onMouseLeave={handleListLeave}
        className="relative flex flex-col items-start gap-1 text-xs text-muted-foreground"
      >
        <span
          aria-hidden="true"
          style={{
            transform: `translate(${pill.left}px, ${pill.top}px)`,
            width: `${pill.width}px`,
            height: `${pill.height}px`,
          }}
          className={cn(
            "pointer-events-none absolute top-0 left-0 rounded-full border border-border/40 bg-muted/45 transition-all duration-200 ease-out",
            pill.visible ? "opacity-100" : "opacity-0"
          )}
        />
        {column.links.map((link) => {
          const linkClass =
            "relative z-10 -mx-2.5 inline-flex items-center px-2.5 py-1 transition-colors duration-200 hover:text-foreground"

          return (
            <li key={link.label}>
              {link.external ? (
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={handleItemEnter}
                  className={linkClass}
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  href={link.href}
                  onMouseEnter={handleItemEnter}
                  className={linkClass}
                >
                  {link.label}
                </Link>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export function Footer() {
  const [email, setEmail] = React.useState("")
  const [website, setWebsite] = React.useState("")
  const [submitting, setSubmitting] = React.useState(false)
  const [subscribed, setSubscribed] = React.useState(false)
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null)

  async function handleSubscribe(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!email.trim() || submitting) return

    setSubmitting(true)
    setErrorMessage(null)

    try {
      const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, timezone, website }),
      })

      const data = (await response.json()) as {
        ok?: boolean
        error?: string
      }

      if (!response.ok || !data.ok) {
        setErrorMessage(data.error ?? "Unable to save right now.")
        trackEvent("newsletter_subscribe", {
          status: "error",
          location: "footer",
        })
        return
      }

      setSubscribed(true)
      setEmail("")
      trackEvent("newsletter_subscribe", {
        status: "success",
        location: "footer",
      })
      window.setTimeout(() => {
        setSubscribed(false)
      }, 3500)
    } catch {
      setErrorMessage("Network error. Please try again.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <footer
      id="footer"
      className="mt-16 border-t border-border/80 bg-card/30 pt-12 pb-10 sm:mt-24 sm:pt-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
            {/* Left: Brand, Summary, Email Input + External Button, and CTA Buttons */}
            <div className="flex flex-col items-start gap-4 lg:col-span-5">
              <Link
                href={SITE_CONFIG.brand.href}
                className="group inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight transition-opacity hover:opacity-90"
              >
                <BrandLogo className="size-7 transition-transform duration-200 group-hover:scale-105" />
                <span className="font-heading text-base font-bold tracking-tight text-foreground">
                  {SITE_CONFIG.brand.name}
                  <span className="text-primary">
                    {SITE_CONFIG.brand.accent}
                  </span>
                </span>
              </Link>

              <p className="max-w-sm text-xs leading-relaxed text-muted-foreground">
                {FOOTER_CONFIG.description}
              </p>

              {/* Inline Email Subscribe with Button Outside */}
              {subscribed ? (
                <div className="inline-flex h-9 items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 text-xs font-medium text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-400/15 dark:text-emerald-300">
                  <Check className="size-3.5 shrink-0" />
                  <span>{HERO_CONFIG.subscribe.successMessage}</span>
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="flex w-full max-w-sm items-center gap-2"
                >
                  <input
                    type="text"
                    name="website"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden"
                  />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={HERO_CONFIG.subscribe.placeholder}
                    aria-label="Email address for newsletter"
                    className="h-9 min-w-0 flex-1 rounded-full border border-border bg-background/80 px-4 text-xs text-foreground transition-colors placeholder:text-muted-foreground focus:border-primary/60 focus:outline-none"
                  />
                  <Button
                    type="submit"
                    size="sm"
                    disabled={submitting}
                    className="h-9 shrink-0 rounded-full px-4 text-xs font-semibold"
                  >
                    {submitting ? (
                      <>
                        <Spinner className="mr-1.5 size-3" />
                        <span>{HERO_CONFIG.subscribe.submittingLabel}</span>
                      </>
                    ) : (
                      <span>{HERO_CONFIG.subscribe.buttonLabel}</span>
                    )}
                  </Button>
                </form>
              )}

              {errorMessage ? (
                <p className="text-xs text-destructive">{errorMessage}</p>
              ) : null}

              {/* Footer Action CTAs */}
              <div className="flex flex-wrap items-center gap-2.5">
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="h-8 rounded-full px-4 text-xs font-semibold"
                >
                  <Link href={FOOTER_CONFIG.cta.href}>
                    <span>{FOOTER_CONFIG.cta.label}</span>
                    <ArrowRight className="ml-1.5 size-3.5" />
                  </Link>
                </Button>

                <Button
                  asChild
                  variant="ghost"
                  size="sm"
                  className="h-8 rounded-full px-3.5 text-xs font-medium text-muted-foreground hover:text-foreground"
                >
                  <Link href="/cookies">
                    <ShieldCheck className="mr-1.5 size-3.5 text-primary" />
                    <span>Cookie preferences</span>
                  </Link>
                </Button>
              </div>
            </div>

            {/* Right: Multi-column Links with Colored Headings */}
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
              {FOOTER_CONFIG.columns.map((column) => (
                <FooterLinkColumn key={column.title} column={column} />
              ))}
            </div>
          </div>

          <Separator className="my-8" />

          <div className="flex flex-col items-start justify-between gap-3 text-xs text-muted-foreground sm:flex-row sm:items-center">
            <span>{FOOTER_CONFIG.copyright}</span>
            <span className="font-mono text-[11px]">
              {SITE_CONFIG.themeHint}
            </span>
          </div>
        </Reveal>
      </div>
    </footer>
  )
}
