import { BLOG_POSTS, HERO_CONFIG, SITE_CONFIG } from "@/config/blog"

export const dynamic = "force-static"

export function GET() {
  const siteTitle = SITE_CONFIG.siteName
  const sections: string[] = [
    `# ${siteTitle} — Full Article Archive`,
    "",
    `> ${HERO_CONFIG.description}`,
    "",
    `Author: ${SITE_CONFIG.author}`,
    `Canonical URL: ${SITE_CONFIG.url}`,
    "",
    "---",
  ]

  for (const post of BLOG_POSTS) {
    sections.push(
      "",
      `## ${post.title}`,
      "",
      `- URL: ${SITE_CONFIG.url}/blog/${post.slug}`,
      `- Category: ${post.category}`,
      `- Published: ${post.publishedAt}`,
      `- Read Time: ${post.readTime}`,
      `- Summary: ${post.subtitle}`,
      "",
      ...post.content.flatMap((paragraph) => [paragraph, ""]),
      "---"
    )
  }

  return new Response(sections.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  })
}
