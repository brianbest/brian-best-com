import Link from "next/link"

export const metadata = { title: "Page not found" }

export default function NotFound() {
  return (
    <div className="page">
      <main id="main">
        <h1>404</h1>
        <p>This page doesn&rsquo;t exist. Maybe it never did, maybe it moved.</p>
        <p>
          <Link href="/">Go to the home page</Link>
        </p>
      </main>
    </div>
  )
}
