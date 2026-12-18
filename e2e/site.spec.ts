import { test, expect, type Page } from "@playwright/test"

const LINKEDIN = "https://www.linkedin.com/in/brianbest101"
const THREADS = "https://www.threads.com/@brianbest.meta"
const YOUTUBE = "https://www.youtube.com/@brianbest"

function collectConsoleErrors(page: Page): string[] {
  const errors: string[] = []
  page.on("console", (msg) => {
    if (msg.type() !== "error") return
    const url = msg.location().url
    // Vercel Analytics' script only exists on Vercel deployments, not locally.
    if (url.includes("/_vercel/") || msg.text().includes("/_vercel/")) return
    errors.push(`${msg.text()}${url ? ` (${url})` : ""}`)
  })
  return errors
}

test.describe("home page", () => {
  test("says who Brian is and where he works", async ({ page }) => {
    const errors = collectConsoleErrors(page)

    const response = await page.goto("/")
    expect(response?.status()).toBe(200)

    await expect(page.locator("h1")).toHaveText("Brian Best")
    await expect(
      page.getByText("principal software developer at Axonify in Waterloo, Ontario"),
    ).toBeVisible()

    await expect(
      page.locator("header").getByText("coding agents, AI code review tooling, and evals"),
    ).toBeVisible()

    // The first link a visitor meets is LinkedIn, and the other profiles follow it.
    const headerLinks = page.locator("header a")
    await expect(headerLinks.first()).toHaveAttribute("href", LINKEDIN)
    await expect(headerLinks).toHaveCount(4)
    await expect(page.locator("header").getByRole("link", { name: "Threads" })).toHaveAttribute("href", THREADS)
    await expect(page.locator("header").getByRole("link", { name: "YouTube" })).toHaveAttribute("href", YOUTUBE)

    expect(errors).toEqual([])
  })

  test("the link-preview description says what Brian builds", async ({ page }) => {
    await page.goto("/")
    for (const selector of ['meta[name="description"]', 'meta[property="og:description"]']) {
      const content = await page.locator(selector).getAttribute("content")
      expect(content).toContain("principal software developer at Axonify in Waterloo, Ontario")
      expect(content).toContain("coding agents, AI code review tooling, and evals")
    }
  })

  test("the About section lists what Brian works on", async ({ page }) => {
    await page.goto("/")
    const work = page.locator("#about ul.work > li")

    await expect(work).toHaveCount(5)
    for (const topic of [
      "AI code review and developer tooling",
      "Evals and benchmarking",
      "Coding agents, several at a time",
      "Hands-on across the stack",
      "Helping the wider team adopt AI",
    ]) {
      await expect(work.filter({ hasText: topic })).toHaveCount(1)
    }
  })

  test("the About section points to Threads, LinkedIn and YouTube", async ({ page }) => {
    await page.goto("/")
    const about = page.locator("#about")

    await expect(about.getByRole("heading", { name: "About", exact: true })).toBeVisible()
    // "Where to find me". The bio above it also mentions YouTube in passing.
    const findMe = about.locator("ul.links")
    await expect(findMe.getByRole("link", { name: "Threads" })).toHaveAttribute("href", THREADS)
    await expect(findMe.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", LINKEDIN)
    await expect(findMe.getByRole("link", { name: "YouTube" })).toHaveAttribute("href", YOUTUBE)
  })

  test("lists every previous role", async ({ page }) => {
    await page.goto("/")
    const roles = page.locator("#roles")

    await expect(roles.locator("ol > li")).toHaveCount(6)
    for (const heading of [
      "Principal Software Developer, Axonify",
      "Senior Software Developer, Axonify",
      "Frontend Developer, Combinaut",
      "Software Engineer, Ubique Networks",
      "Co-Founder & CTO, Phased.io",
    ]) {
      await expect(roles.getByRole("heading", { name: heading })).toBeVisible()
    }
    await expect(roles.getByText("2026 – present (current)")).toBeVisible()
    await expect(roles.getByText(/Still hands-on: shipping end-to-end features/)).toBeVisible()
    await expect(roles.getByText(/owning a technical area rather than managing a team/)).toBeVisible()
    await expect(roles.getByText("LLM agent capabilities")).toHaveCount(0)
  })

  test("has no writing or blog section", async ({ page }) => {
    await page.goto("/")
    await expect(page.locator('a[href^="/blog"]')).toHaveCount(0)
    await expect(page.getByRole("heading", { name: /writing|blog/i })).toHaveCount(0)
  })

  test("jump links scroll to their sections", async ({ page }) => {
    await page.goto("/")
    await page.getByRole("navigation").getByRole("link", { name: "Previous roles" }).click()
    await expect(page).toHaveURL(/#roles$/)
    await expect(page.locator("#roles-heading")).toBeInViewport()
  })

  test("stand-alone links are big enough to tap on a phone", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 740 })
    await page.goto("/")
    const links = page.locator("nav a, .links a")
    const count = await links.count()
    expect(count).toBeGreaterThanOrEqual(11)
    for (let i = 0; i < count; i++) {
      const box = await links.nth(i).boundingBox()
      expect(box?.height, await links.nth(i).textContent() ?? "").toBeGreaterThanOrEqual(24)
    }
  })

  test("fits a phone screen without sideways scrolling", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 })
    await page.goto("/")
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    )
    expect(overflow).toBe(0)
  })
})

test.describe("old addresses", () => {
  for (const [from, to] of [
    ["/about", "/#about"],
    ["/contact", "/#about"],
    ["/projects", "/#projects"],
    ["/blog", "/"],
    ["/blog/2026-05-mcp-is-the-real-unlock", "/"],
    ["/chat", "/"],
    ["/job-fit", "/"],
  ]) {
    test(`${from} redirects to ${to}`, async ({ page }) => {
      const response = await page.request.fetch(from, { maxRedirects: 0 })
      expect(response.status()).toBe(307)
      expect(response.headers()["location"]).toBe(to)

      await page.goto(from)
      await expect(page.locator("h1")).toHaveText("Brian Best")
    })
  }

  test("unknown addresses get a plain 404 with a way home", async ({ page }) => {
    const response = await page.goto("/this-route-does-not-exist")
    expect(response?.status()).toBe(404)
    await expect(page.locator("h1")).toHaveText("404")
    await expect(page.getByRole("link", { name: "Go to the home page" })).toHaveAttribute("href", "/")
  })
})

test.describe("machine-readable routes", () => {
  test("the home page exposes a working og:image", async ({ page }) => {
    await page.goto("/")
    const imageUrl = await page.locator('meta[property="og:image"]').getAttribute("content")
    expect(imageUrl).toBeTruthy()

    // metadataBase makes the URL absolute (https://www.brianbest.com/...);
    // fetch its path against the server under test instead.
    const { pathname, search } = new URL(imageUrl as string)
    const imageResponse = await page.request.get(pathname + search)
    expect(imageResponse.status()).toBe(200)
    expect(imageResponse.headers()["content-type"]).toContain("image/png")
  })

  test("canonical and preview addresses use the host that serves the site", async ({ page }) => {
    await page.goto("/")
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://www.brianbest.com",
    )
    const image = await page.locator('meta[property="og:image"]').getAttribute("content")
    expect(image).toMatch(/^https:\/\/www\.brianbest\.com\/opengraph-image/)
  })

  test("describes Brian to search engines as structured data", async ({ page }) => {
    await page.goto("/")
    const json = await page.locator('script[type="application/ld+json"]').textContent()
    const person = JSON.parse(json as string)

    expect(person["@type"]).toBe("Person")
    expect(person.name).toBe("Brian Best")
    expect(person.jobTitle).toBe("Principal Software Developer")
    expect(person.worksFor.name).toBe("Axonify")
    expect(person.sameAs).toEqual(expect.arrayContaining([LINKEDIN, THREADS, YOUTUBE]))
  })

  test("sends basic security headers", async ({ request }) => {
    const headers = (await request.get("/")).headers()
    expect(headers["x-content-type-options"]).toBe("nosniff")
    expect(headers["x-frame-options"]).toBe("DENY")
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin")
  })

  test("sitemap.xml lists only the home page", async ({ request }) => {
    const body = await (await request.get("/sitemap.xml")).text()
    expect(body).toContain("<loc>https://www.brianbest.com/</loc>")
    expect(body).not.toContain("/blog")
    expect(body.match(/<loc>/g)).toHaveLength(1)
  })

  test("robots.txt allows crawling and points at the sitemap", async ({ request }) => {
    const body = await (await request.get("/robots.txt")).text()
    expect(body).toContain("Allow: /")
    expect(body).toContain("Sitemap: https://www.brianbest.com/sitemap.xml")
  })

  test("llms-full.txt serves the profile and projects as plain text", async ({ request }) => {
    const response = await request.get("/llms-full.txt")
    expect(response.status()).toBe(200)
    expect(response.headers()["content-type"]).toContain("text/plain")

    const body = await response.text()
    expect(body).toContain("Career Profile")
    expect(body).toContain("# Project: MCP Server for Email Workflows")
    expect(body).not.toContain("/blog/")
  })
})
