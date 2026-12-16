"use client"

import posthog from "posthog-js"

export const COOKIE_CONSENT_KEY = "iamsuraj_cookie_consent"
export const COOKIE_CONSENT_EVENT = "iamsuraj:cookie-consent"

export type CookieConsentChoice = "accepted" | "rejected" | "undecided"

export function getCookieConsent(): CookieConsentChoice {
  if (typeof document === "undefined") return "undecided"

  const prefix = `${COOKIE_CONSENT_KEY}=`
  const match = document.cookie
    .split("; ")
    .find((row) => row.trim().startsWith(prefix))

  if (!match) return "undecided"

  const value = match.slice(prefix.length).trim()
  if (value === "accepted" || value === "rejected") {
    return value
  }
  return "undecided"
}

export function isPostHogConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN ||
    process.env.NEXT_PUBLIC_POSTHOG_KEY
  )
}

export function trackEvent(
  eventName: string,
  properties?: Record<string, string | number | boolean | undefined>
) {
  if (typeof window === "undefined") return
  if (!isPostHogConfigured()) return

  try {
    posthog.capture(eventName, properties)
  } catch {
    // Analytics must never interrupt user interactions
  }
}
