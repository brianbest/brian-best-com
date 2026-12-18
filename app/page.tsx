import { careerProfile } from "@/lib/career-profile"
import { LINKS } from "@/lib/links"
import { getProjects } from "@/lib/projects"
import { formatYears } from "@/lib/roles"

const FIND_ME = [
  {
    name: "LinkedIn",
    href: LINKS.linkedin,
    note: "the best way to reach me, and my full work history",
  },
  { name: "Threads", href: LINKS.threads, note: "@brianbest.meta" },
  { name: "YouTube", href: LINKS.youtube, note: "occasional videos" },
  { name: "GitHub", href: LINKS.github, note: "code and projects" },
]

const WORK = [
  {
    name: "AI code review and developer tooling",
    detail:
      "I design and tune AI-assisted code review, balancing cost, accuracy, and safety so automated review earns engineers\u2019 trust.",
  },
  {
    name: "Evals and benchmarking",
    detail:
      "I build evaluation and load-testing harnesses for AI features, because a model change without a benchmark is a guess.",
  },
  {
    name: "Coding agents, several at a time",
    detail:
      "I run multiple AI coding agents in parallel every day, build the tooling that keeps them reliable, and prototype fast.",
  },
  {
    name: "Hands-on across the stack",
    detail:
      "Backend services, modernizing legacy front ends to React, architecture calls, and stepping in when a high-stakes customer demo or escalation has to land.",
  },
  {
    name: "Helping the wider team adopt AI",
    detail:
      "I help lead our internal AI engineering community and our shared standards for working with coding agents.",
  },
]

export default async function Home() {
  const projects = await getProjects()
  const roles = careerProfile.experiences

  return (
    <div className="page">
      <header className="panel">
        {/* The wobbly border is an SVG so it stays crisp at any size. */}
        <svg className="panel-border" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0.8 1.6 C30 0.4 70 2.2 99.3 0.9 C99.9 30 98.7 70 99.2 98.8 C70 99.6 30 98.2 0.9 99.1 C0.2 70 1.5 30 0.8 1.6 Z" />
        </svg>

        <div className="panel-text">
          <h1>Brian Best</h1>
          <p className="lede">
            I&rsquo;m a principal software developer at Axonify in Waterloo, Ontario.
          </p>
          <p>I build coding agents, AI code review tooling, and evals for AI features.</p>
          <p>
            The best place to find me is <a href={LINKS.linkedin}>LinkedIn</a>. I&rsquo;m also on{" "}
            <a href={LINKS.threads}>Threads</a>, <a href={LINKS.youtube}>YouTube</a>, and{" "}
            <a href={LINKS.github}>GitHub</a>.
          </p>
        </div>
      </header>

      <nav className="jump" aria-label="On this page">
        <a href="#about">About</a>
        <a href="#roles">Previous roles</a>
        <a href="#projects">Side projects</a>
      </nav>

      <main id="main">
        <section id="about" aria-labelledby="about-heading">
          <h2 id="about-heading">About</h2>
          <p>
            I&rsquo;ve been building software for more than twelve years, and for the last three
            or so most of it has been AI. At Axonify I set the technical direction for AI
            automation: the coding agents our own engineers work with, and the AI features
            inside the product our customers use. I like building software that still works
            after the demo ends.
          </p>
          <p>
            I got here the long way. I started in radio broadcasting, moved into web development,
            co-founded a startup, and then spent six years at Axonify going from developer to
            principal. Years of live radio turned out to be good practice for explaining
            complicated systems to people. I still do that: at work, in the occasional talk, and
            now and then on <a href={LINKS.youtube}>YouTube</a>.
          </p>

          <h3>What I work on</h3>
          <ul className="work">
            {WORK.map((item) => (
              <li key={item.name}>
                <strong>{item.name}.</strong> {item.detail}
              </li>
            ))}
          </ul>

          <h3>Where to find me</h3>
          <ul className="links">
            {FIND_ME.map((link) => (
              <li key={link.name}>
                <a href={link.href}>{link.name}</a>
                <span className="note"> &mdash; {link.note}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="roles" aria-labelledby="roles-heading">
          <h2 id="roles-heading">Previous roles</h2>
          <p className="section-note">Where I&rsquo;ve worked, most recent first.</p>
          <ol className="roles">
            {roles.map((role) => (
              <li key={role.id}>
                <h3>
                  {role.title}, {role.company}
                </h3>
                <p className="meta">
                  {formatYears(role.startDate, role.endDate)}
                  {role.endDate === null && " (current)"} &middot; {role.location}
                </p>
                <p>{role.summary}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="projects" aria-labelledby="projects-heading">
          <h2 id="projects-heading">Side projects</h2>
          <p className="section-note">Things I build off the clock.</p>
          <ul className="projects">
            {projects.map((project) => (
              <li key={project.id}>
                <h3>
                  {project.url ? <a href={project.url}>{project.title}</a> : project.title}
                </h3>
                <p>{project.description}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer>
        <p>&copy; {new Date().getFullYear()} Brian Best</p>
        <nav aria-label="Profiles">
          {FIND_ME.map((link) => (
            <a key={link.name} href={link.href}>
              {link.name}
            </a>
          ))}
        </nav>
      </footer>
    </div>
  )
}
