import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { Navbar } from "@/components/blog/navbar"
import { Footer } from "@/components/blog/footer"
import { Reveal } from "@/components/blog/reveal"
import { ArticleContent } from "@/components/blog/article-content"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

interface LegalPageLayoutProps {
  badge: string
  title: string
  subtitle: string
  lastUpdated: string
  blocks: readonly string[]
  children?: React.ReactNode
}

export function LegalPageLayout({
  badge,
  title,
  subtitle,
  lastUpdated,
  blocks,
  children,
}: LegalPageLayoutProps) {
  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      <Navbar />

      <main className="mx-auto w-[92%] max-w-4xl flex-1 pt-10 pb-8 sm:w-[90%] sm:pt-14">
        <Reveal>
          <Link
            href="/"
            className="group inline-flex items-center gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
            <span>Back to home</span>
          </Link>
        </Reveal>

        <article className="mt-8">
          <Reveal delayMs={60}>
            <div className="flex flex-wrap items-center gap-3">
              <Badge
                variant="outline"
                className="rounded-full border-primary/40 bg-primary/15 px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-primary uppercase"
              >
                {badge}
              </Badge>
              <span className="font-mono text-xs text-muted-foreground">
                Last updated: {lastUpdated}
              </span>
            </div>
          </Reveal>

          <Reveal delayMs={120}>
            <h1 className="mt-4 font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
              {title}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {subtitle}
            </p>
          </Reveal>

          {children ? <div className="mt-6">{children}</div> : null}

          <Separator className="my-8" />

          <Reveal delayMs={180}>
            <ArticleContent blocks={blocks} />
          </Reveal>
        </article>
      </main>

      <Footer />
    </div>
  )
}
