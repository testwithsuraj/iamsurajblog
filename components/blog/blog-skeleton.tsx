import {
  Card,
  CardFooter,
  CardHeader,
} from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

export function BlogCardSkeleton() {
  return (
    <Card className="flex h-full flex-col justify-between gap-4 rounded-xl border border-border/45 bg-transparent p-5 ring-0 has-data-[slot=card-footer]:pb-5 sm:p-6 sm:has-data-[slot=card-footer]:pb-6">
      <div className="flex flex-col gap-4">
        {/* Framed cover image placeholder */}
        <Skeleton className="aspect-[16/10] w-full rounded-md border border-border/60" />

        {/* Category + read time + title + subtitle */}
        <CardHeader className="gap-2.5 p-0">
          <div className="flex items-center justify-between gap-2">
            <Skeleton className="h-5 w-20 rounded-full" />
            <Skeleton className="h-4 w-16 rounded-sm" />
          </div>
          <Skeleton className="h-6 w-4/5 rounded-sm" />
          <Skeleton className="h-4 w-full rounded-sm" />
          <Skeleton className="h-4 w-3/4 rounded-sm" />
        </CardHeader>
      </div>

      {/* Footer metadata + CTA placeholder */}
      <CardFooter className="mt-1 flex items-center justify-between border-t border-border/70 p-0 pt-4">
        <Skeleton className="h-4 w-24 rounded-sm" />
        <Skeleton className="h-4 w-14 rounded-sm" />
      </CardFooter>
    </Card>
  )
}

export function BlogGridSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="flex flex-col gap-8">
      {/* Category filter pills skeleton */}
      <div className="flex flex-wrap items-center gap-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-8 w-24 rounded-none" />
        ))}
      </div>

      {/* Section label + 2-column grid skeleton */}
      <div className="flex flex-col gap-4">
        <Skeleton className="h-4 w-28 rounded-none" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {Array.from({ length: count }).map((_, i) => (
            <BlogCardSkeleton key={i} />
          ))}
        </div>
      </div>
    </div>
  )
}

export function BlogPostSkeleton() {
  return (
    <div className="mx-auto w-[92%] max-w-6xl pt-10 pb-8 sm:w-[90%] sm:pt-14">
      <Skeleton className="h-4 w-32 rounded-none" />

      <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start md:gap-10 lg:gap-12">
        <div className="flex flex-col pt-1 md:col-span-7">
          <div className="flex flex-wrap items-center gap-3">
            <Skeleton className="h-5 w-20 rounded-full" />
            <Skeleton className="h-4 w-24 rounded-sm" />
            <Skeleton className="h-4 w-16 rounded-sm" />
          </div>

          <div className="mt-4 flex flex-col gap-3">
            <Skeleton className="h-9 w-4/5 rounded-sm" />
            <Skeleton className="h-5 w-full rounded-sm" />
          </div>
        </div>

        <div className="rounded-lg border border-border/60 bg-card/40 p-3 sm:p-4 md:col-span-5">
          <Skeleton className="aspect-[16/10] w-full rounded-md" />
        </div>
      </div>

      <div className="mt-12 flex max-w-4xl flex-col gap-4">
        <Skeleton className="h-4 w-full rounded-sm" />
        <Skeleton className="h-4 w-11/12 rounded-sm" />
        <Skeleton className="h-4 w-4/5 rounded-sm" />
        <Skeleton className="mt-2 h-4 w-full rounded-sm" />
        <Skeleton className="h-4 w-5/6 rounded-sm" />
      </div>
    </div>
  )
}
