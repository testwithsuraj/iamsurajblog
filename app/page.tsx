import type { Metadata } from "next"

import { HERO_CONFIG, SITE_CONFIG } from "@/config/blog"
import { Navbar } from "@/components/blog/navbar"
import { HeroSection } from "@/components/blog/hero-section"
import { BlogCatalog } from "@/components/blog/blog-catalog"
import { Footer } from "@/components/blog/footer"

const siteTitle = SITE_CONFIG.siteName

export const metadata: Metadata = {
  title: `${siteTitle} — ${HERO_CONFIG.title}`,
  description: HERO_CONFIG.description,
  alternates: {
    canonical: "/",
  },
}

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: siteTitle,
    description: HERO_CONFIG.description,
    url: SITE_CONFIG.url,
    author: {
      "@type": "Person",
      name: SITE_CONFIG.author,
    },
  }

  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 sm:px-6 lg:px-8">
        <HeroSection />
        <BlogCatalog />
      </main>

      <Footer />
    </div>
  )
}
