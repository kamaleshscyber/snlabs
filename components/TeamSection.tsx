import Image from "next/image";

const TEAM_MEMBERS = [
  {
    name: "Founder Name",
    role: "Founder & CEO",
    focus: "Direction, client engagements, and overseeing VAPT operations.",
    image: "/team/ceo.webp",
    initials: "CEO",
  },
  {
    name: "CFO Name",
    role: "CFO",
    focus: "Operations, finance, and managing project resources.",
    image: "/team/cfo.webp",
    initials: "CFO",
  },
  {
    name: "CTO Name",
    role: "CTO",
    focus: "Technical architecture, testing workflows, and tooling.",
    image: "/team/cto.webp",
    initials: "CTO",
  },  {
    name: "CTO Name",
    role: "CTO",
    focus: "Technical architecture, testing workflows, and tooling.",
    image: "/team/cto.webp",
    initials: "CTO",
  },  {
    name: "CTO Name",
    role: "CTO",
    focus: "Technical architecture, testing workflows, and tooling.",
    image: "/team/cto.webp",
    initials: "CTO",
  },  {
    name: "CTO Name",
    role: "CTO",
    focus: "Technical architecture, testing workflows, and tooling.",
    image: "/team/cto.webp",
    initials: "CTO",
  },
];

export default function TeamSection() {
  return (
    <section id="team" className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-xl">
          <h2 className="font-heading text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
            Meet the team.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            A small group of cybersecurity students who like breaking things
            properly.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM_MEMBERS.map((member, index) => (
            <div
              key={index}
              className="flex flex-col border border-border bg-surface p-6 transition-colors hover:border-accent/60"
            >
              {/* Small profile image — falls back to initials if image is empty */}
              <div className="relative h-14 w-14 overflow-hidden border border-border bg-background">
                {member.image ? (
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center font-mono text-xs text-accent">
                    {member.initials}
                  </div>
                )}
              </div>

              <h3 className="mt-6 font-heading text-lg font-medium tracking-tight text-foreground">
                {member.name}
              </h3>

              <p className="mt-1 font-mono text-xs tracking-wider text-muted uppercase">
                {member.role}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-muted">
                {member.focus}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}