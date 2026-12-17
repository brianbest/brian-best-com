import { getProjects } from "@/lib/projects"
import { getPublicProfileAsText } from "@/lib/career-profile"
import { LINKS } from "@/lib/links"

// Content is read from the filesystem at build time; regenerated on deploy.
export const dynamic = "force-static"

// llms-full.txt: the site as one plain-text document for LLM readers.
// Carries the full career profile and project write-ups, which the page itself only summarises.
export async function GET() {
  const projects = await getProjects()

  const projectsText = projects
    .map(
      (project) => `===

# Project: ${project.title}

${project.url ? `URL: ${project.url}\n` : ""}Tags: ${project.tags.join(", ")}

${project.description}

${project.content?.trim() ?? ""}`,
    )
    .join("\n\n")

  const body = `# brianbest.com — full site content for LLMs

Brian Best is a principal software developer at Axonify in Waterloo, Ontario.
This file contains his career profile and side projects in plain text.

LinkedIn: ${LINKS.linkedin}
Threads: ${LINKS.threads}
YouTube: ${LINKS.youtube}
GitHub: ${LINKS.github}

${getPublicProfileAsText().trim()}

# Projects

${projectsText}
`

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  })
}
