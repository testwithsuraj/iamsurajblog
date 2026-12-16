import type { Metadata } from "next"

import { LegalPageLayout } from "@/components/blog/legal-page-layout"
import { SITE_CONFIG } from "@/config/blog"

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms of use for ${SITE_CONFIG.siteName}.`,
  alternates: { canonical: "/terms" },
}

const TERMS_BLOCKS = [
  `By accessing or reading ${SITE_CONFIG.siteName} (${SITE_CONFIG.url}), you agree to these Terms & Conditions. If you do not agree, please discontinue using the site.`,
  "## 1. Intellectual Property & Code Snippets",
  "- **Articles & Media:** Unless otherwise noted, written articles, diagrams, and custom visuals on this site belong to the site author.",
  "- **Code Examples:** Short code snippets shared in technical write-ups may be reused in your own projects unless a specific third-party license is stated, at your own risk.",
  "## 2. Acceptable Use",
  "You agree not to:",
  "- Attempt to disrupt, overload, scrape at abusive rates, or bypass rate limits on any endpoint (including `/api/subscribe`).",
  "- Submit automated spam, malicious payloads, or third-party email addresses without permission.",
  "- Misrepresent content from this site as your own original publication.",
  "## 3. Newsletter Subscriptions",
  "Subscribing to email updates is voluntary. We may pause, modify, or discontinue email notifications at any time without notice.",
  "## 4. External Links",
  "Articles frequently link to external documentation, research papers, vendor announcements, and third-party tools. We do not control and are not responsible for the content, availability, or privacy practices of external websites.",
  "## 5. No Warranties & Limitation of Liability",
  "All articles, benchmarks, configuration examples, and technical notes are provided **as is** for informational and educational purposes without warranties of any kind. To the fullest extent permitted by law, the site author is not liable for any direct, indirect, or consequential damages arising from your use of information or code on this site.",
  "## 6. Updates to These Terms",
  "We may revise these Terms & Conditions from time to time. Continued use of the site after updates are posted constitutes acceptance of the revised terms.",
] as const

export default function TermsPage() {
  return (
    <LegalPageLayout
      badge="Legal"
      title="Terms & Conditions"
      subtitle="Rules for using this site, reusing technical snippets, and interacting with external links."
      lastUpdated="Dec 16, 2026"
      blocks={TERMS_BLOCKS}
    />
  )
}
