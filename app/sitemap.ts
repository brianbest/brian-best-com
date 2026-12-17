import type { MetadataRoute } from "next"

// The site is a single page.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://brianbest.com/",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ]
}
