import { BLOG_POSTS, HERO_CONFIG, SITE_CONFIG } from "@/config/blog"

export const dynamic = "force-static"

export function GET() {
  const siteTitle = SITE_CONFIG.siteName
  const lines: string[] = [
    `# ${siteTitle}`,
    "",
    `> ${HERO_CONFIG.description}`,
    "",
    `Author: ${SITE_CONFIG.author}`,
    `URL: ${SITE_CONFIG.url}`,
    "",
    "## Full Content",
    "",
    `- [Full Articles (Markdown)](${SITE_CONFIG.url}/llms-full.txt): Complete plain-text content of all articles for AI indexing and answer engines.`,
    "",
    "## Articles",
    "",
    ...BLOG_POSTS.map(
      (post) =>
        `- [${post.title}](${SITE_CONFIG.url}/blog/${post.slug}): ${post.subtitle} (${post.category}, ${post.publishedAt})`
    ),
    "",
    "## Discovery",
    "",
    `- [Sitemap](${SITE_CONFIG.url}/sitemap.xml)`,
    `- [Robots](${SITE_CONFIG.url}/robots.txt)`,
  ]

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  })
}
