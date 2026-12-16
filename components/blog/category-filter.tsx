"use client"

import { CATEGORY_BADGE_STYLES, type BlogCategory } from "@/config/blog"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"

interface CategoryFilterProps {
  categories: readonly BlogCategory[]
  activeCategory: BlogCategory
  onSelectCategory: (category: BlogCategory) => void
  counts: Record<BlogCategory, number>
}

export function CategoryFilter({
  categories,
  activeCategory,
  onSelectCategory,
  counts,
}: CategoryFilterProps) {
  return (
    <div
      role="tablist"
      aria-label="Filter articles by category"
      className="flex flex-wrap items-center justify-center gap-2"
    >
      {categories.map((category) => {
        const isActive = category === activeCategory
        return (
          <Badge
            key={category}
            asChild
            variant="outline"
            className={cn(
              "h-7 cursor-pointer gap-1.5 rounded-full px-3 text-xs font-medium transition-all duration-150 select-none active:scale-[0.96]",
              isActive
                ? CATEGORY_BADGE_STYLES[category]
                : "border-border bg-card/60 text-muted-foreground hover:border-foreground/25 hover:bg-muted/70 hover:text-foreground"
            )}
          >
            <button
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectCategory(category)}
            >
              <span>{category}</span>
              <span className="font-mono text-[10px] opacity-75">
                {counts[category] ?? 0}
              </span>
            </button>
          </Badge>
        )
      })}
    </div>
  )
}
