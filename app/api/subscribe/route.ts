import { after, NextResponse } from "next/server"

import { getDb } from "@/lib/db"
import { flushLogs, logEvent } from "@/lib/posthog-logs"

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const TIMEZONE_REGEX = /^[A-Za-z0-9_/+ -]{1,64}$/

const RATE_WINDOW_MS = 60_000
const RATE_MAX_REQUESTS = 5
const ipHits = new Map<string, { count: number; resetAt: number }>()

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const entry = ipHits.get(ip)

  if (!entry || now > entry.resetAt) {
    ipHits.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS })
    return false
  }

  entry.count += 1
  return entry.count > RATE_MAX_REQUESTS
}

export async function POST(request: Request) {
  try {
    const contentLength = Number(request.headers.get("content-length") ?? "0")
    if (contentLength > 2048) {
      return NextResponse.json(
        { ok: false, error: "Request too large." },
        { status: 413, headers: { "Cache-Control": "no-store" } }
      )
    }

    const forwardedFor = request.headers.get("x-forwarded-for")
    const clientIp =
      forwardedFor?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown"

    if (isRateLimited(clientIp)) {
      logEvent("warn", "Newsletter subscribe rate limited", {
        endpoint: "/api/subscribe",
      })
      after(flushLogs)
      return NextResponse.json(
        { ok: false, error: "Too many requests. Please try again shortly." },
        { status: 429, headers: { "Cache-Control": "no-store" } }
      )
    }

    let body: unknown
    try {
      body = await request.json()
    } catch {
      return NextResponse.json(
        { ok: false, error: "Invalid request body." },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      )
    }

    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, error: "Invalid request payload." },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      )
    }

    const payload = body as Record<string, unknown>

    // Honeypot check: silently accept bot submissions without writing to DB
    if (typeof payload.website === "string" && payload.website.trim() !== "") {
      return NextResponse.json(
        { ok: true, message: "Added. You are on the list." },
        { status: 200, headers: { "Cache-Control": "no-store" } }
      )
    }

    const rawEmail = typeof payload.email === "string" ? payload.email : ""
    const email = rawEmail.trim().toLowerCase()

    if (!email || email.length > 254 || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      )
    }

    const rawTimezone =
      typeof payload.timezone === "string" ? payload.timezone.trim() : ""
    const timezone =
      rawTimezone && TIMEZONE_REGEX.test(rawTimezone) ? rawTimezone : null

    const sql = getDb()
    await sql`
      INSERT INTO subscribers (email, timezone, consent, status)
      VALUES (${email}, ${timezone}, TRUE, 'active')
      ON CONFLICT (email) DO UPDATE
      SET timezone = COALESCE(EXCLUDED.timezone, subscribers.timezone),
          consent = TRUE
    `

    logEvent("info", "Newsletter subscriber saved", {
      endpoint: "/api/subscribe",
      has_timezone: timezone !== null,
    })
    after(flushLogs)

    return NextResponse.json(
      { ok: true, message: "Added. You are on the list." },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    )
  } catch (error) {
    console.error("Subscribe API error:", error)
    logEvent("error", "Newsletter subscribe failed", {
      endpoint: "/api/subscribe",
      error_type: error instanceof Error ? error.name : "unknown",
    })
    after(flushLogs)
    return NextResponse.json(
      { ok: false, error: "Unable to save right now. Please try again." },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    )
  }
}
