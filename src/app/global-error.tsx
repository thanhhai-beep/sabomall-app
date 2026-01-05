"use client"

import { useEffect } from "react"
import { ErrorBoundary } from "@/component/ErrorClient"

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.log("error", error)
  }, [error])

  return (
    <html>
      <body>
        <ErrorBoundary reset={reset} />
      </body>
    </html>
  )
}
