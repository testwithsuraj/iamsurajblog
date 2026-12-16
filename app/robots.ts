import type { MetadataRoute } from "next"

import { SITE_CONFIG } from "@/config/blog"

const AI_AND_SEARCH_CRAWLERS = [
  "*",
  "Googlebot",
  "Google-Extended",
  "Bingbot",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-Web",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Applebot",
  "Applebot-Extended",
  "DuckAssistBot",
  "CCBot",
  "Meta-ExternalAgent",
  "YouBot",
] as const

export default function robots(): MetadataRoute.Robots {
  return {
    rules: AI_AND_SEARCH_CRAWLERS.map((userAgent) => ({
      userAgent,
      allow: "/",
    })),
    sitemap: `${SITE_CONFIG.url}/sitemap.xml`,
    host: SITE_CONFIG.url,
  }
}
