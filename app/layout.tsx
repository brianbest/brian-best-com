import type React from "react"
import type { Metadata, Viewport } from "next"
import { Patrick_Hand } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { LINKS } from "@/lib/links"
import { BUILDS, DESCRIPTION, SITE_URL } from "@/lib/site"
import "./globals.css"

// Hand-lettered face for the name and section headings. Body text uses the system font.
const hand = Patrick_Hand({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-hand",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Brian Best | Principal Software Developer at Axonify",
    template: "%s | Brian Best",
  },
  description: DESCRIPTION,
  authors: [{ name: "Brian Best", url: SITE_URL }],
  creator: "Brian Best",
  publisher: "Brian Best",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Brian Best",
    locale: "en_CA",
    url: SITE_URL,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    creator: "@brianbest",
    site: "@brianbest",
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
}

// The same facts as the page, in the form search engines read (schema.org Person).
const PERSON = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Brian Best",
  url: SITE_URL,
  jobTitle: "Principal Software Developer",
  description: BUILDS.replace(/^He builds/, "Builds"),
  worksFor: { "@type": "Organization", name: "Axonify", url: "https://axonify.com" },
  workLocation: {
    "@type": "Place",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Waterloo",
      addressRegion: "ON",
      addressCountry: "CA",
    },
  },
  sameAs: [LINKS.linkedin, LINKS.threads, LINKS.youtube, LINKS.github],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA" className={hand.variable}>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          // Built from constants above, never from user input. "<" is escaped so the
          // JSON can't close the script tag.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON).replace(/</g, "\\u003c") }}
        />
        <Analytics />
      </body>
    </html>
  )
}
