/** @type {import('next').NextConfig} */
const nextConfig = {
  // Nothing on the site needs to be framed, sniffed, or given device access.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ]
  },

  // The site is one page. Addresses from the previous multi-page site land on the
  // closest part of it instead of a 404. Temporary (307) on purpose: the old pages
  // are archived, not deleted, so these stay easy to undo.
  async redirects() {
    return [
      { source: "/about", destination: "/#about", permanent: false },
      { source: "/contact", destination: "/#about", permanent: false },
      { source: "/projects", destination: "/#projects", permanent: false },
      { source: "/blog", destination: "/", permanent: false },
      { source: "/blog/:slug*", destination: "/", permanent: false },
      { source: "/chat", destination: "/", permanent: false },
      { source: "/job-fit", destination: "/", permanent: false },
    ]
  },
}

export default nextConfig
