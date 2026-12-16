"use client"

import * as React from "react"
import Script from "next/script"
import { usePathname, useSearchParams } from "next/navigation"
import posthog from "posthog-js"

import {
  COOKIE_CONSENT_EVENT,
  getCookieConsent,
  type CookieConsentChoice,
} from "@/lib/analytics"

const POSTHOG_TOKEN =
  process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN ||
  process.env.NEXT_PUBLIC_POSTHOG_KEY
const POSTHOG_HOST =
  process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com"
const CLARITY_ID = "zu1qshu3pk"

function PostHogPageviewTracker() {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  React.useEffect(() => {
    if (!POSTHOG_TOKEN || !pathname) return

    const search = searchParams?.toString()
    const url = search
      ? `${window.location.origin}${pathname}?${search}`
      : `${window.location.origin}${pathname}`

    posthog.capture("$pageview", { $current_url: url })
  }, [pathname, searchParams])

  return null
}

function subscribeToConsent(callback: () => void) {
  window.addEventListener(COOKIE_CONSENT_EVENT, callback)
  return () => {
    window.removeEventListener(COOKIE_CONSENT_EVENT, callback)
  }
}

function getServerConsent(): CookieConsentChoice {
  return "undecided"
}

export function AnalyticsProvider() {
  const consent = React.useSyncExternalStore(
    subscribeToConsent,
    getCookieConsent,
    getServerConsent
  )
  const initializedRef = React.useRef(false)

  React.useEffect(() => {
    if (!POSTHOG_TOKEN) return

    if (!initializedRef.current) {
      posthog.init(POSTHOG_TOKEN, {
        api_host: POSTHOG_HOST,
        person_profiles: "identified_only",
        capture_pageview: false,
        capture_pageleave: true,
        capture_exceptions: true,
        persistence: consent === "accepted" ? "localStorage+cookie" : "memory",
        respect_dnt: true,
      })
      initializedRef.current = true
      return
    }

    posthog.set_config({
      persistence: consent === "accepted" ? "localStorage+cookie" : "memory",
    })
  }, [consent])

  return (
    <>
      {POSTHOG_TOKEN ? (
        <React.Suspense fallback={null}>
          <PostHogPageviewTracker />
        </React.Suspense>
      ) : null}

      {CLARITY_ID && consent === "accepted" ? (
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", ${JSON.stringify(CLARITY_ID)});
          `}
        </Script>
      ) : null}
    </>
  )
}
