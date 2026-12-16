import type { Metadata } from "next"

import { LegalPageLayout } from "@/components/blog/legal-page-layout"
import { SITE_CONFIG } from "@/config/blog"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${SITE_CONFIG.siteName} collects, uses, and protects your information.`,
  alternates: { canonical: "/privacy" },
}

const PRIVACY_BLOCKS = [
  `This Privacy Policy explains what data ${SITE_CONFIG.siteName} (${SITE_CONFIG.url}) collects, why it is collected, and the choices you have.`,
  "## 1. Information We Collect",
  "- **Newsletter Subscriptions:** When you submit your email in the subscribe form, we store your email address, browser timezone, consent flag, and subscription status in our PostgreSQL database (hosted on Neon). We also use temporary in-memory rate limiting by IP address to prevent spam; rate-limit counters are not persisted to the database.",
  "- **Product & Usage Analytics (PostHog):** We use PostHog to measure pageviews, pageleave events, client-side errors, article read-depth milestones (25%, 50%, 75%, 100%), category filter selections, and newsletter signup success or error counts. We do not send your email address to PostHog. Before you accept cookies, PostHog runs in cookieless memory mode and respects browser Do Not Track (DNT) signals.",
  "- **Heatmaps & Session Recordings (Microsoft Clarity):** If you click **Accept all** on the cookie banner, Microsoft Clarity loads to capture interaction heatmaps and anonymized session replays so we can improve readability and layout. Clarity masks sensitive inputs by default. If you reject or ignore the cookie banner, Clarity is not loaded.",
  "- **Server & Hosting Logs:** Our hosting provider (Vercel) processes standard HTTP request metadata (such as IP address, user agent, and requested URL) to deliver pages securely and defend against abuse.",
  "## 2. How We Use Information",
  "- Send email notifications when new articles are published (only if you subscribe).",
  "- Understand which articles and topics readers finish so we can write more useful technical notes.",
  "- Detect and fix broken layouts, JavaScript exceptions, and performance bottlenecks.",
  "- Protect the site and API routes from automated spam and rate-limit abuse.",
  "## 3. Third-Party Service Providers",
  "We rely on the following infrastructure and analytics providers, each governed by their own privacy and security policies:",
  "- **Vercel** (website hosting and edge delivery)",
  "- **Neon** (serverless PostgreSQL storage for newsletter subscribers)",
  "- **PostHog** (product analytics and error/event logging, US Cloud)",
  "- **Microsoft Clarity** (heatmaps and session replay, only when cookies are accepted)",
  "We do not sell, rent, or trade your personal information to third parties.",
  "## 4. Data Retention and Your Rights",
  "- **Analytics & Recordings:** PostHog free-tier event data is retained for up to 1 year, and Microsoft Clarity dashboard recordings are retained for 90 days.",
  "- **Cookie Choice:** You can accept or reject optional analytics cookies at any time on our [Cookie Policy](/cookies) page.",
  "- **Newsletter Removal:** You can request removal of your subscribed email address at any time by replying to any newsletter email or contacting the site owner.",
  "## 5. Changes to This Policy",
  "We may update this Privacy Policy as the site evolves. The date at the top of this page reflects the most recent revision.",
] as const

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      badge="Legal"
      title="Privacy Policy"
      subtitle="A clear breakdown of what we track, what we store, and how your cookie choices control analytics."
      lastUpdated="Dec 16, 2026"
      blocks={PRIVACY_BLOCKS}
    />
  )
}
