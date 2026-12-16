import type { MetadataRoute } from "next"

import { BLOG_POSTS, SITE_CONFIG } from "@/config/blog"

export default function sitemap(): MetadataRoute.Sitemap {
  const postEntries: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => {
    const parsedDate = new Date(post.publishedAt)
    return {
      url: `${SITE_CONFIG.url}/blog/${post.slug}`,
      lastModified: Number.isNaN(parsedDate.getTime())
        ? new Date()
        : parsedDate,
      changeFrequency: "monthly",
      priority: post.featured ? 0.9 : 0.8,
    }
  })

  return [
    {
      url: SITE_CONFIG.url,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...postEntries,
  ]
}
