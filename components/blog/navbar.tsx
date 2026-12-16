"use client"

import * as React from "react"
import Link from "next/link"
import { useTheme } from "next-themes"
import { Bell, CheckCircle2, Mail, Menu, Monitor, Moon, Sun, X } from "lucide-react"

import { HERO_CONFIG, SITE_CONFIG } from "@/config/blog"
import { trackEvent } from "@/lib/analytics"
import { cn } from "@/lib/utils"
import { BrandLogo } from "@/components/blog/brand-logo"
import { Button } from "@/components/ui/button"

const emptySubscribe = () => () => {}

export function Navbar() {
  const { resolvedTheme, setTheme } = useTheme()
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )
  const [mobileOpen, setMobileOpen] = React.useState(false)
  const [popupOpen, setPopupOpen] = React.useState(false)
  const [email, setEmail] = React.useState("")
  const [website, setWebsite] = React.useState("")
  const [consent, setConsent] = React.useState(true)
  const [submitting, setSubmitting] = React.useState(false)
  const [subscribed, setSubscribed] = React.useState(false)
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null)

  React.useEffect(() => {
    if (!popupOpen) return
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setPopupOpen(false)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [popupOpen])

  function toggleTheme() {
    setTheme(resolvedTheme === "dark" ? "light" : "dark")
  }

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
          location: popupOpen ? "modal" : "navbar",
        })
        return
      }

      setSubscribed(true)
      setEmail("")
      trackEvent("newsletter_subscribe", {
        status: "success",
        location: popupOpen ? "modal" : "navbar",
      })

      if (popupOpen) {
        window.setTimeout(() => {
          setPopupOpen(false)
          setSubscribed(false)
        }, 1200)
      } else {
        window.setTimeout(() => {
          setSubscribed(false)
        }, 3500)
      }
    } catch {
      setErrorMessage("Network error. Please try again.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Brand */}
          <Link
            href={SITE_CONFIG.brand.href}
            className="group inline-flex shrink-0 items-center gap-2.5 text-sm font-semibold tracking-tight transition-opacity hover:opacity-90"
          >
            <BrandLogo className="size-7 transition-transform duration-200 group-hover:scale-105" />
            <span className="font-heading text-base font-bold tracking-tight">
              {SITE_CONFIG.brand.name}
              <span className="text-primary">{SITE_CONFIG.brand.accent}</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          {SITE_CONFIG.navLinks.length > 0 && (
            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-5 lg:flex"
            >
              {SITE_CONFIG.navLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "relative text-sm transition-colors duration-200 hover:text-foreground",
                    item.active
                      ? "font-medium text-primary hover:text-primary"
                      : "text-muted-foreground"
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          )}

          {/* Right Controls: [Desktop Email Form or Green Confirmed Text] -> [Theme Toggle] */}
          <div className="flex items-center gap-2">
            {/* Desktop */}
            {subscribed ? (
              <p className="hidden items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400 md:inline-flex">
                <CheckCircle2 className="size-3.5 shrink-0" />
                <span>{HERO_CONFIG.subscribe.successMessage}</span>
              </p>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="hidden items-center gap-2 md:flex"
              >
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  aria-hidden="true"
                  className="sr-only"
                />
                <div className="flex h-8 w-44 items-center gap-2 rounded-full border border-border/70 bg-card/50 px-3 lg:w-52">
                  <Mail className="size-3.5 shrink-0 text-muted-foreground" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      if (errorMessage) setErrorMessage(null)
                    }}
                    placeholder={
                      errorMessage
                        ? "Try again"
                        : HERO_CONFIG.subscribe.placeholder
                    }
                    title={errorMessage ?? undefined}
                    aria-label="Email address"
                    className="h-full min-w-0 flex-1 border-0 bg-transparent text-xs text-foreground placeholder:text-muted-foreground/80 outline-none focus:outline-none focus:ring-0"
                  />
                </div>

                <Button
                  type="submit"
                  size="sm"
                  loading={submitting}
                  className="mb-[3px] h-[29px] rounded-full px-4 font-semibold"
                >
                  {!submitting && (
                    <Bell className="size-3.5 origin-top animate-[bell-ring_0.9s_ease-in-out_infinite] motion-reduce:animate-none" />
                  )}
                  <span>
                    {submitting
                      ? HERO_CONFIG.subscribe.submittingLabel
                      : SITE_CONFIG.cta.label}
                  </span>
                </Button>
              </form>
            )}

            {/* Mobile Notify me button (shown outside only while mobile menu is closed) */}
            {!mobileOpen && (
              <Button
                type="button"
                size="sm"
                onClick={() => setPopupOpen(true)}
                className="mb-[3px] h-[29px] rounded-full px-3.5 font-semibold md:hidden"
              >
                <Bell className="size-3.5 origin-top animate-[bell-ring_0.9s_ease-in-out_infinite] motion-reduce:animate-none" />
                <span>{SITE_CONFIG.cta.label}</span>
              </Button>
            )}

            {/* Theme toggle shifted to the right */}
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              title={SITE_CONFIG.themeHint}
              className="text-muted-foreground transition-transform duration-200 hover:scale-105 hover:text-foreground"
            >
              {!mounted ? (
                <Monitor className="size-4" />
              ) : resolvedTheme === "dark" ? (
                <Sun className="size-4" />
              ) : (
                <Moon className="size-4" />
              )}
            </Button>

            {SITE_CONFIG.navLinks.length > 0 && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                className="lg:hidden"
              >
                {mobileOpen ? (
                  <X className="size-4" />
                ) : (
                  <Menu className="size-4" />
                )}
              </Button>
            )}
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileOpen && SITE_CONFIG.navLinks.length > 0 && (
          <div className="border-t border-border bg-background px-4 py-4 lg:hidden animate-in fade-in slide-in-from-top-2 duration-200">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
              {SITE_CONFIG.navLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "py-1 text-sm transition-colors",
                    item.active
                      ? "font-medium text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {item.label}
                </Link>
              ))}
              <Button
                type="button"
                size="sm"
                onClick={() => {
                  setMobileOpen(false)
                  setPopupOpen(true)
                }}
                className="mt-2 mb-[3px] h-[33px] w-full rounded-full font-semibold md:hidden"
              >
                <Bell className="size-3.5 origin-top animate-[bell-ring_0.9s_ease-in-out_infinite] motion-reduce:animate-none" />
                <span>{SITE_CONFIG.cta.label}</span>
              </Button>
            </nav>
          </div>
        )}
      </header>

      {/* Mobile Subscribe Popup Modal */}
      {popupOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="subscribe-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs animate-in fade-in duration-150"
          onClick={() => setPopupOpen(false)}
        >
          <div
            className="relative w-full max-w-sm rounded-xl border border-border bg-card p-5 shadow-xl animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Green confirmation message ABOVE the form heading */}
            {subscribed && (
              <p className="mb-3 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="size-3.5 shrink-0" />
                <span>{HERO_CONFIG.subscribe.successMessage}</span>
              </p>
            )}

            <div className="flex items-start justify-between gap-3">
              <div>
                <h2
                  id="subscribe-modal-title"
                  className="font-heading text-base font-bold text-foreground"
                >
                  {SITE_CONFIG.cta.label}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {HERO_CONFIG.subscribe.popupDescription}
                </p>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                onClick={() => setPopupOpen(false)}
                aria-label="Close popup"
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="size-4" />
              </Button>
            </div>

            <form onSubmit={handleSubscribe} className="mt-4 flex flex-col gap-3">
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                aria-hidden="true"
                className="sr-only"
              />
              <div className="flex h-10 items-center gap-2.5 rounded-full border border-border/70 bg-background/60 px-3.5">
                <Mail className="size-4 shrink-0 text-muted-foreground" />
                <input
                  type="email"
                  required
                  autoFocus
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (errorMessage) setErrorMessage(null)
                  }}
                  placeholder={HERO_CONFIG.subscribe.placeholder}
                  aria-label="Email address"
                  className="h-full min-w-0 flex-1 border-0 bg-transparent text-sm text-foreground placeholder:text-muted-foreground/80 outline-none focus:outline-none focus:ring-0"
                />
              </div>

              <label className="flex cursor-pointer items-center gap-2.5 px-1 text-xs text-muted-foreground select-none">
                <input
                  type="checkbox"
                  required
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="size-4 shrink-0 cursor-pointer rounded border-border accent-primary"
                />
                <span>{HERO_CONFIG.subscribe.consentLabel}</span>
              </label>

              <Button
                type="submit"
                size="default"
                loading={submitting}
                className="mb-[3px] h-[37px] w-full rounded-full font-semibold"
              >
                {!submitting && (
                  <Bell className="size-4 origin-top animate-[bell-ring_0.9s_ease-in-out_infinite] motion-reduce:animate-none" />
                )}
                <span>
                  {submitting
                    ? HERO_CONFIG.subscribe.submittingLabel
                    : HERO_CONFIG.subscribe.buttonLabel}
                </span>
              </Button>
            </form>

            {errorMessage && (
              <p className="mt-3 text-xs font-medium text-destructive">
                {errorMessage}
              </p>
            )}
          </div>
        </div>
      )}
    </>
  )
}
