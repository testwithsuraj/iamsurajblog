"use client"

import * as React from "react"

import {
  BLOG_POSTS,
  CATEGORY_OPTIONS,
  type BlogCategory,
} from "@/config/blog"
import { CategoryFilter } from "@/components/blog/category-filter"
import { BlogGrid } from "@/components/blog/blog-grid"
import { trackEvent } from "@/lib/analytics"

export function BlogCatalog() {
  const [activeCategory, setActiveCategory] =
    React.useState<BlogCategory>("All")

  const counts = React.useMemo(() => {
    const map: Record<BlogCategory, number> = {
      All: BLOG_POSTS.length,
      Engineering: 0,
      Design: 0,
      Systems: 0,
      Essays: 0,
    }
    for (const post of BLOG_POSTS) {
      map[post.category] = (map[post.category] ?? 0) + 1
    }
    return map
  }, [])

  const filteredPosts = React.useMemo(() => {
    if (activeCategory === "All") return BLOG_POSTS
    return BLOG_POSTS.filter((post) => post.category === activeCategory)
  }, [activeCategory])

  function handleSelectCategory(category: BlogCategory) {
    setActiveCategory(category)
    trackEvent("category_filter_selected", { category })
  }

  return (
    <div id="articles" className="flex flex-col gap-6">
      <CategoryFilter
        categories={CATEGORY_OPTIONS}
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
        counts={counts}
      />

      <BlogGrid
        posts={filteredPosts}
        grouped={activeCategory === "All"}
        activeCategory={activeCategory}
      />
    </div>
  )
}
