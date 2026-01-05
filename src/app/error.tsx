"use client"

import { ErrorBoundary } from "@/component/ErrorClient"

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  console.error("error", error)

  return <ErrorBoundary reset={reset} />
}
