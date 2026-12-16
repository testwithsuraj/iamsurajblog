import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"

import { BLOG_POSTS, CATEGORY_BADGE_STYLES, SITE_CONFIG } from "@/config/blog"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Navbar } from "@/components/blog/navbar"
import { Footer } from "@/components/blog/footer"
import { Reveal } from "@/components/blog/reveal"
import { ArticleReadTracker } from "@/components/analytics/article-read-tracker"

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = BLOG_POSTS.find((item) => item.slug === slug)

  if (!post) {
    return {
      title: "Article Not Found",
    }
  }

  const canonicalUrl = `/blog/${post.slug}`
  const publishedDate = new Date(post.publishedAt)
  const publishedTime = Number.isNaN(publishedDate.getTime())
    ? undefined
    : publishedDate.toISOString()

  return {
    title: post.title,
    description: post.excerpt || post.subtitle,
    keywords: [post.category, ...SITE_CONFIG.keywords],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "article",
      url: canonicalUrl,
      title: post.title,
      description: post.excerpt || post.subtitle,
      publishedTime,
      authors: [SITE_CONFIG.author],
      section: post.category,
      images: [
        {
          url: post.coverImage,
          alt: post.coverAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt || post.subtitle,
      images: [post.coverImage],
    },
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = BLOG_POSTS.find((item) => item.slug === slug)

  if (!post) {
    notFound()
  }

  const publishedDate = new Date(post.publishedAt)
  const wordCount = post.content
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt || post.subtitle,
    articleBody: post.content.join("\n\n"),
    articleSection: post.category,
    keywords: [post.category, ...SITE_CONFIG.keywords].join(", "),
    wordCount,
    inLanguage: "en",
    isAccessibleForFree: true,
    image: `${SITE_CONFIG.url}${post.coverImage}`,
    datePublished: Number.isNaN(publishedDate.getTime())
      ? post.publishedAt
      : publishedDate.toISOString(),
    author: {
      "@type": "Person",
      name: SITE_CONFIG.author,
      url: SITE_CONFIG.url,
    },
    publisher: {
      "@type": "Person",
      name: SITE_CONFIG.author,
      url: SITE_CONFIG.url,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_CONFIG.url}/blog/${post.slug}`,
    },
  }

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_CONFIG.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: post.title,
        item: `${SITE_CONFIG.url}/blog/${post.slug}`,
      },
    ],
  }

  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navbar />
      <ArticleReadTracker
        slug={post.slug}
        title={post.title}
        category={post.category}
      />

      <main className="mx-auto w-[92%] max-w-6xl flex-1 pt-10 pb-8 sm:w-[90%] sm:pt-14">
        <Reveal>
          <Link
            href="/"
            className="group inline-flex items-center gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
            <span>Back to all articles</span>
          </Link>
        </Reveal>

        <article className="mt-8">
          {/* Split Header: Left metadata/title/subtitle, Right framed cover image */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start md:gap-10 lg:gap-12">
            <div className="flex flex-col pt-1 md:col-span-7">
              <Reveal delayMs={60}>
                <div className="flex flex-wrap items-center gap-3">
                  <Badge
                    variant="outline"
                    className={cn(
                      "rounded-full px-2.5 py-0.5 font-mono text-[10px] tracking-wider uppercase",
                      CATEGORY_BADGE_STYLES[post.category]
                    )}
                  >
                    {post.category}
                  </Badge>
                  <span className="font-mono text-xs text-muted-foreground">
                    {post.publishedAt}
                  </span>
                  <span className="text-border">•</span>
                  <span className="font-mono text-xs text-muted-foreground">
                    {post.readTime}
                  </span>
                </div>
              </Reveal>

              <Reveal delayMs={120}>
                <h1 className="mt-4 font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
                  {post.title}
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {post.subtitle}
                </p>
              </Reveal>
            </div>

            <Reveal delayMs={160} className="md:col-span-5">
              <div className="overflow-hidden rounded-lg border border-border/60 bg-card/40 p-3 sm:p-4">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md border border-border/50 bg-muted/30">
                  <Image
                    src={post.coverImage}
                    alt={post.coverAlt}
                    fill
                    priority
                    sizes="(max-width: 768px) 92vw, 400px"
                    className="object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>

          {/* Main Article Body aligned with header edges */}
          <div className="mt-10 w-full">
            <Separator className="mb-8" />

            <Reveal delayMs={200}>
              <div className="flex max-w-4xl flex-col gap-5 text-sm leading-7 text-foreground/90 sm:text-base sm:leading-8">
                {post.content.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </Reveal>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  )
}
