"use client"

import * as React from "react"
import { ShieldCheck } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  COOKIE_CONSENT_EVENT,
  COOKIE_CONSENT_KEY,
  getCookieConsent,
  type CookieConsentChoice,
} from "@/lib/analytics"

function subscribeToConsent(callback: () => void) {
  window.addEventListener(COOKIE_CONSENT_EVENT, callback)
  return () => {
    window.removeEventListener(COOKIE_CONSENT_EVENT, callback)
  }
}

function getServerConsent(): CookieConsentChoice {
  return "undecided"
}

export function CookiePreferencesControl() {
  const consent = React.useSyncExternalStore(
    subscribeToConsent,
    getCookieConsent,
    getServerConsent
  )

  function updateConsent(choice: "accepted" | "rejected") {
    document.cookie = `${COOKIE_CONSENT_KEY}=${choice}; max-age=31536000; path=/; SameSite=Lax`
    window.dispatchEvent(
      new CustomEvent(COOKIE_CONSENT_EVENT, { detail: choice })
    )
  }

  return (
    <div className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-card/60 p-4 sm:flex-row sm:items-center">
      <div className="flex items-start gap-3">
        <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" />
        <div className="flex flex-col gap-0.5">
          <span className="font-heading text-sm font-semibold text-foreground">
            Current preference:{" "}
            <span className="font-mono text-primary uppercase">{consent}</span>
          </span>
          <span className="text-xs text-muted-foreground">
            You can change your analytics cookie setting at any time.
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2.5">
        <Button
          type="button"
          variant={consent === "rejected" ? "secondary" : "outline"}
          size="sm"
          onClick={() => updateConsent("rejected")}
          className="h-8 rounded-full px-4 font-medium"
        >
          Reject all
        </Button>
        <Button
          type="button"
          variant={consent === "accepted" ? "default" : "outline"}
          size="sm"
          onClick={() => updateConsent("accepted")}
          className="h-8 rounded-full px-4 font-semibold"
        >
          Accept all
        </Button>
      </div>
    </div>
  )
}
