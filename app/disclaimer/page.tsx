import type { Metadata } from "next"

import { LegalPageLayout } from "@/components/blog/legal-page-layout"
import { SITE_CONFIG } from "@/config/blog"

export const metadata: Metadata = {
  title: "Disclaimer",
  description: `Editorial, security research, and external link disclaimers for ${SITE_CONFIG.siteName}.`,
  alternates: { canonical: "/disclaimer" },
}

const DISCLAIMER_BLOCKS = [
  `The content published on ${SITE_CONFIG.siteName} (${SITE_CONFIG.url}) reflects personal engineering notes, summaries of public technical announcements, and educational commentary.`,
  "## 1. Informational Purpose Only",
  "Nothing on this website constitutes professional legal, financial, compliance, or enterprise security advice. Always verify vendor documentation, pricing, and security controls before making production or procurement decisions.",
  "## 2. Cybersecurity & AI Coverage",
  "Articles discussing cybersecurity tools, vulnerabilities, benchmarks, or AI models (such as defensive security research or red-teaming evaluations) are strictly for educational and defensive awareness. Do not test security techniques on systems you do not own or lack explicit authorization to assess.",
  "## 3. Accuracy of Pricing & Benchmarks",
  "Third-party product pricing, free-tier limits, and benchmark scores change frequently. While we cite official announcements and public documentation at the time of publication, check the original vendor page for current terms.",
  "## 4. Personal Views",
  "Opinions expressed in articles are the author's own and do not represent the views of any employer, client, or vendor mentioned.",
] as const

export default function DisclaimerPage() {
  return (
    <LegalPageLayout
      badge="Legal"
      title="Disclaimer"
      subtitle="Important notes regarding technical accuracy, cybersecurity coverage, and third-party references."
      lastUpdated="Dec 16, 2026"
      blocks={DISCLAIMER_BLOCKS}
    />
  )
}
