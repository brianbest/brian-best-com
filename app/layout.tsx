import type React from "react"
import type { Metadata, Viewport } from "next"
import { Patrick_Hand } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

// Hand-lettered face for the name and section headings. Body text uses the system font.
const hand = Patrick_Hand({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-hand",
  display: "swap",
})

const DESCRIPTION =
  "Brian Best is a principal software developer at Axonify in Waterloo, Ontario."

export const metadata: Metadata = {
  metadataBase: new URL("https://brianbest.com"),
  title: {
    default: "Brian Best | Principal Software Developer at Axonify",
    template: "%s | Brian Best",
  },
  description: DESCRIPTION,
  authors: [{ name: "Brian Best", url: "https://brianbest.com" }],
  creator: "Brian Best",
  publisher: "Brian Best",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Brian Best",
    locale: "en_CA",
    url: "https://brianbest.com",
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

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={hand.variable}>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
