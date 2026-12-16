import {
  CATEGORY_ACCENT_BAR_STYLES,
  type BlogCategory,
  type BlogPost,
} from "@/config/blog"
import { cn } from "@/lib/utils"
import { BlogCard } from "@/components/blog/blog-card"
import { Reveal } from "@/components/blog/reveal"

interface BlogGridProps {
  posts: readonly BlogPost[]
  grouped?: boolean
  activeCategory?: BlogCategory
}

function SectionHeading({
  title,
  count,
  barClassName,
}: {
  title: string
  count: number
  barClassName: string
}) {
  return (
    <div className="flex items-center gap-3">
      <span
        aria-hidden="true"
        className={cn("h-4 w-1 rounded-full", barClassName)}
      />
      <h2 className="font-heading text-xs font-bold tracking-[0.18em] text-foreground uppercase">
        {title}
      </h2>
      <div className="h-px flex-1 bg-gradient-to-r from-border/70 to-transparent" />
      <span className="font-mono text-[11px] text-muted-foreground">
        {count} {count === 1 ? "article" : "articles"}
      </span>
    </div>
  )
}

export function BlogGrid({
  posts,
  grouped = true,
  activeCategory = "All",
}: BlogGridProps) {
  if (posts.length === 0) {
    return (
      <div className="border border-border bg-card p-10 text-center">
        <p className="text-sm text-muted-foreground">
          No articles in this category yet.
        </p>
      </div>
    )
  }

  if (!grouped) {
    return (
      <section className="flex flex-col gap-4">
        <SectionHeading
          title={activeCategory}
          count={posts.length}
          barClassName={CATEGORY_ACCENT_BAR_STYLES[activeCategory]}
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {posts.map((post, index) => (
            <BlogCard key={post.slug} post={post} index={index} />
          ))}
        </div>
      </section>
    )
  }

  const sections = Array.from(new Set(posts.map((post) => post.section)))

  return (
    <div className="flex flex-col gap-12 sm:gap-14">
      {sections.map((section, sectionIndex) => {
        const sectionPosts = posts.filter((post) => post.section === section)
        const sectionId = section
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "")
        const waitForScroll = sectionIndex > 0
        return (
          <section
            key={section}
            id={sectionId}
            className="flex scroll-mt-20 flex-col gap-4"
          >
            <Reveal waitForScroll={waitForScroll}>
              <SectionHeading
                title={section}
                count={sectionPosts.length}
                barClassName={
                  sectionIndex === 0 ? "bg-primary" : "bg-muted-foreground/45"
                }
              />
            </Reveal>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
              {sectionPosts.map((post, index) => (
                <BlogCard
                  key={post.slug}
                  post={post}
                  index={index}
                  waitForScroll={waitForScroll}
                />
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}
