import type { Metadata } from "next"

import { LegalPageLayout } from "@/components/blog/legal-page-layout"
import { CookiePreferencesControl } from "@/components/blog/cookie-preferences-control"
import { SITE_CONFIG } from "@/config/blog"

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: `How ${SITE_CONFIG.siteName} uses essential and optional analytics cookies.`,
  alternates: { canonical: "/cookies" },
}

const COOKIE_BLOCKS = [
  `This Cookie Policy explains how ${SITE_CONFIG.siteName} uses cookies and browser storage, and how you can change your preference at any time.`,
  "## 1. Essential & Preference Storage",
  "- **`iamsuraj_cookie_consent`:** Stores your banner decision (`accepted` or `rejected`) for up to 1 year so we do not repeatedly show the cookie prompt and can enforce your choice.",
  "- **Theme Preference (`theme`):** Stored locally by `next-themes` to remember whether you selected light or dark mode.",
  "## 2. Optional Analytics & Behavioral Cookies",
  "Optional analytics storage is only enabled if you click **Accept all**:",
  "- **PostHog:** When you accept cookies, PostHog uses `localStorage+cookie` persistence to connect visits across sessions. When you reject or have not yet decided, PostHog runs in **cookieless memory mode** without writing persistent browser cookies.",
  "- **Microsoft Clarity:** Only loaded after you click **Accept all**. Clarity sets first-party and Microsoft cookies (such as `_clck` and `_clsk`) to generate anonymized heatmaps and session replays.",
  "## 3. Managing Your Choice",
  "You can switch between **Accept all** and **Reject all** using the control at the top of this page, or clear cookies directly in your browser settings. Note that blocking cookies in your browser or using privacy shields may also prevent optional scripts from loading.",
] as const

export default function CookiePolicyPage() {
  return (
    <LegalPageLayout
      badge="Legal"
      title="Cookie Policy"
      subtitle="Details on essential preference storage and optional analytics cookies, plus a live control to update your choice."
      lastUpdated="Dec 16, 2026"
      blocks={COOKIE_BLOCKS}
    >
      <CookiePreferencesControl />
    </LegalPageLayout>
  )
}
