import { Navbar } from "@/components/blog/navbar"
import { Footer } from "@/components/blog/footer"
import { BlogGridSkeleton } from "@/components/blog/blog-skeleton"
import { Skeleton } from "@/components/ui/skeleton"
import { Spinner } from "@/components/ui/spinner"

export default function HomeLoading() {
  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      <Navbar />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 sm:px-6 lg:px-8">
        <section className="pt-12 pb-8 sm:pt-16 sm:pb-10">
          <div className="mb-4 inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
            <Spinner className="text-primary" />
            <span>Loading articles...</span>
          </div>
          <Skeleton className="h-10 w-64 rounded-none sm:h-12 sm:w-80" />
          <div className="mt-4 flex max-w-2xl flex-col gap-2">
            <Skeleton className="h-4 w-full rounded-none" />
            <Skeleton className="h-4 w-5/6 rounded-none" />
          </div>
        </section>

        <BlogGridSkeleton count={4} />
      </main>

      <Footer />
    </div>
  )
}
