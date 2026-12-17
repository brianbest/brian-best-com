# brianbest.com

Brian Best's personal site: one plain, readable page. It says who he is (principal software
developer at Axonify in Waterloo, Ontario), points to LinkedIn, Threads, YouTube and GitHub,
and lists his previous roles and side projects.

The look is deliberately simple: black text on a white page, a hand-lettered name and
headings, a stick figure, and ordinary blue links. No dark theme, no animation, no blog.

## Tech stack

- **Next.js 15** (App Router) + **React 19** + **TypeScript**, statically generated
- One hand-written stylesheet (`app/globals.css`), no CSS framework
- **Vitest** (unit) + **Playwright** (end-to-end) for tests
- Deployed on **Vercel**

## Getting started

Needs Node.js 20 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
```

| Script | What it does |
|--------|--------------|
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint (flat config in `eslint.config.mjs`) |
| `npm run test:run` | Vitest unit tests once |
| `npm run test:e2e` | Playwright end-to-end tests (`npx playwright install chromium` first) |

There are no environment variables.

## Where things live

| To change | Edit |
|-----------|------|
| The intro and About text | `app/page.tsx` |
| LinkedIn, Threads, YouTube, GitHub addresses | `lib/links.ts` |
| Previous roles (titles, dates, summaries) | `experiences` in `lib/career-profile.ts` |
| Side projects | one markdown file per project in `content/projects/` |
| Colours, fonts, spacing | `app/globals.css` |
| Page title and description | `app/layout.tsx` |
| The link-preview image and favicon | `app/opengraph-image.tsx`, `app/icon.tsx` |
| The stick figure | `components/stick-figure.tsx` |
| Redirects from old addresses | `next.config.mjs` |

`lib/career-profile.ts` holds much more than the page shows (skills, education, awards,
longer role write-ups). The page uses only the roles list; the rest is published in full
at `/llms-full.txt` for LLM readers.

## Routes

| Route | What it is |
|-------|------------|
| `/` | The whole site |
| `/llms-full.txt` | Career profile and project write-ups as plain text |
| `/sitemap.xml`, `/robots.txt` | For crawlers |
| `/opengraph-image`, `/icon` | Generated link-preview image and favicon |

Addresses from the previous site (`/about`, `/contact`, `/projects`, `/blog`, `/blog/*`,
`/chat`, `/job-fit`) redirect to the home page.

## The previous site

The earlier terminal-styled site (blog, projects page, contact page, AI chat) is kept in
[`archive/2026-terminal-site/`](archive/2026-terminal-site/README.md), including all 54 blog
posts. It is not built or deployed. That folder's README explains how to bring pieces back.

## Things to know

- `next build` enforces TypeScript and ESLint. Run `npx tsc --noEmit` and `npm run lint`
  before pushing.
- The heading font is Patrick Hand (SIL Open Font License). The page loads it through
  `next/font/google`; `assets/fonts/PatrickHand-Regular.ttf` is the copy used to draw the
  link-preview image and favicon.
- `package.json` overrides Next's bundled `postcss` to `^8.5.10` to clear a security
  advisory. Keep it until Next ships a newer postcss.

## Deployment

Deployed on Vercel: push to `main`, Vercel builds and deploys.

## License

MIT
