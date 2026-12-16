import { Navbar } from "@/components/blog/navbar"
import { Footer } from "@/components/blog/footer"
import { BlogPostSkeleton } from "@/components/blog/blog-skeleton"
import { Spinner } from "@/components/ui/spinner"

export default function BlogPostLoading() {
  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      <Navbar />

      <main className="flex-1">
        <div className="mx-auto flex w-[92%] max-w-6xl items-center gap-2 pt-8 font-mono text-xs text-muted-foreground sm:w-[90%]">
          <Spinner className="text-primary" />
          <span>Loading article...</span>
        </div>
        <BlogPostSkeleton />
      </main>

      <Footer />
    </div>
  )
}
