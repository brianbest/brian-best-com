"use client"

import { useEffect } from "react"
import Link from "next/link"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="page">
      <main id="main">
        <h1>Something broke</h1>
        <p>This page failed to load. It is probably my fault.</p>
        <p>
          <button type="button" onClick={reset}>
            Try again
          </button>{" "}
          or <Link href="/">go to the home page</Link>.
        </p>
      </main>
    </div>
  )
}
