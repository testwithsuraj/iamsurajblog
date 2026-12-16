"use client"

import * as React from "react"
import { ShieldCheck, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { COOKIE_CONSENT_EVENT, COOKIE_CONSENT_KEY } from "@/lib/analytics"

const COOKIE_CONSENT_PREFIX = `${COOKIE_CONSENT_KEY}=`
const emptySubscribe = () => () => {}

function hasCookieDecision(): boolean {
  if (typeof document === "undefined") return true
  return document.cookie
    .split("; ")
    .some((row) => row.trim().startsWith(COOKIE_CONSENT_PREFIX))
}

export function CookieBanner() {
  const decided = React.useSyncExternalStore(
    emptySubscribe,
    hasCookieDecision,
    () => true
  )
  const [dismissed, setDismissed] = React.useState(false)

  function saveDecision(choice: "accepted" | "rejected") {
    document.cookie = `${COOKIE_CONSENT_PREFIX}${choice}; max-age=31536000; path=/; SameSite=Lax`
    window.dispatchEvent(
      new CustomEvent(COOKIE_CONSENT_EVENT, { detail: choice })
    )
    setDismissed(true)
  }

  if (decided || dismissed) return null

  return (
    <aside
      aria-label="Cookie preferences"
      className="fixed right-4 bottom-4 z-50 w-[calc(100%-2rem)] max-w-sm rounded-xl border border-border bg-card p-5 shadow-xl animate-in fade-in slide-in-from-bottom-3 duration-300"
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <ShieldCheck className="size-4 shrink-0 text-primary" />
              <h3 className="font-heading text-sm font-semibold tracking-normal text-foreground">
                We value your privacy
              </h3>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              onClick={() => setDismissed(true)}
              aria-label="Close cookie notice"
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="size-4" />
            </Button>
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            We use essential cookies to keep this site secure and optional
            cookies to remember your preferences.
          </p>
        </div>

        <div className="flex items-center justify-end gap-2.5">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => saveDecision("rejected")}
            className="h-8 rounded-full px-4 font-medium"
          >
            Reject all
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={() => saveDecision("accepted")}
            className="mb-[3px] h-[29px] rounded-full px-4 font-semibold"
          >
            Accept all
          </Button>
        </div>
      </div>
    </aside>
  )
}
