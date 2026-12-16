"use client"

import * as React from "react"
import NextError from "next/error"
import posthog from "posthog-js"

export default function GlobalError({
  error,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  React.useEffect(() => {
    try {
      posthog.captureException(error)
    } catch {
      // Error reporting must never break the error page itself.
    }
  }, [error])

  return (
    // global-error must include html and body tags
    <html lang="en">
      <body>
        <NextError statusCode={0} />
      </body>
    </html>
  )
}
