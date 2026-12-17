# Archive: the 2026 "Terminal Notebook" site

This folder holds the previous version of brianbest.com: the dark, terminal-styled,
multi-page site with a blog, a projects page, a contact page and an AI chat. It was
taken off the live site in December 2026 when the site was simplified to a single
plain page. Nothing here was deleted. Nothing here is built, linted, type-checked,
tested or deployed.

The last commit where this was the live site is `7baf63d`.

## What is here

| Path | What it was |
| --- | --- |
| `content/blog/` | All 54 blog posts, as markdown with frontmatter |
| `app/` | Every page and route: home, `/about`, `/blog`, `/projects`, `/contact`, `/chat`, the chat and job-fit APIs, `rss.xml`, the old `llms-full.txt`, Open Graph images |
| `components/` | The terminal UI: nav, footer, command palette, post cards, MDX rendering, the chat experience |
| `lib/` | `posts.ts` (blog loader), `ai/` (chat prompt, validation, rate limiting, logging), syntax highlighting, the old Open Graph template |
| `e2e/` | The Playwright tests for the old site |
| `spec/` | The AI chat PRD, implementation plan and analytics schema |
| `styles/`, `tailwind.config.ts`, `postcss.config.mjs` | The Tailwind theme |
| `assets/fonts/` | Geist fonts used by the old Open Graph images |
| `package.json`, `next.config.mjs`, `.env.example` | The old dependency list and config |
| `README.old-site.md` | The old README, including the design system notes |

Files that still exist at the top level in a new form (`app/page.tsx`, `app/layout.tsx`,
`app/globals.css` and so on) are kept here as copies of their old versions.

Content that the new page only summarises is still live data, not archived:
`lib/career-profile.ts` (full career history, skills, education, awards) and
`content/projects/` (full project write-ups). Both are served in full at `/llms-full.txt`.

## Bringing something back

The simplest way to see or restore the whole old site is from git:

```bash
git checkout 7baf63d            # look at the old site as it was
git checkout 7baf63d -- .       # or bring every old file back into the working tree
```

To restore one piece (the blog, for example) into the current site:

1. Move `content/blog/` back to the top-level `content/` folder.
2. Move the pages and code it needs back to the same paths at the top level
   (`app/blog/`, `lib/posts.ts`, the components those pages import).
3. Add back the dependencies listed in this folder's `package.json` that the
   current one no longer has (Tailwind, `next-mdx-remote`, and so on).
4. Remove the matching redirect in the top-level `next.config.mjs`.

The AI chat also needs `OPENAI_API_KEY` set; see `.env.example` here.
