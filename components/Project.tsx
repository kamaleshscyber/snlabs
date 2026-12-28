const PROJECTS = [
  {
    name: "Project 01",
    status: "In progress",
    description:
      "Details coming soon. Add a short summary of what this project does and what it solves.",
    tag: "VAPT",
    link: "",
  },
  {
    name: "Project 02",
    status: "Planned",
    description:
      "Details coming soon. Use this slot for internal tooling, research, or a client engagement.",
    tag: "Tooling",
    link: "",
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-xl">
          <h2 className="font-heading text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
            Projects.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Tools, research, and work we are currently building. More will be
            added here as we ship.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {PROJECTS.map((project, index) => (
            <div
              key={index}
              className="flex flex-col justify-between border border-border bg-surface p-6 transition-colors hover:border-accent/60"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs tracking-wider text-accent uppercase">
                    {project.tag}
                  </span>
                  <span className="border border-border bg-background px-2.5 py-0.5 font-mono text-xs text-muted">
                    {project.status}
                  </span>
                </div>

                <h3 className="mt-5 font-heading text-xl font-medium tracking-tight text-foreground">
                  {project.name}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>
              </div>

              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-block text-sm font-medium text-foreground transition-colors hover:text-accent"
                >
                  View project →
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}