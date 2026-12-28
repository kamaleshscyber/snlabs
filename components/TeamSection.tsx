import Image from "next/image";

const TEAM_MEMBERS = [
  {
    name: "Kamalesh S",
    role: "Chief Executive Officer (CEO)",
    focus: "Sales, Company Strategy & Final Quality Sign-Off",
    image: "/team/ceo.webp",
    initials: "KS",
  },
  {
    name: "Bagatheeshwar A",
    role: "CTO & Product Lead",
    focus: "Security Tool Building, Architecture & Cloud Security",
    image: "/team/cto.webp",
    initials: "BA",
  },
  {
    name: "Saraswathi S",
    role: "Offensive & Bug Bounty Lead",
    focus: "Client Pentesting, Bug Hunting & Red Teaming",
    image: "/team/rto.webp",
    initials: "SS",
  },
  {
    name: "Ragavi S",
    role: "Defensive & Incident Lead",
    focus: "Breach Response, Forensics & Threat Monitoring",
    image: "/team/bto.webp",
    initials: "RS",
  },
  {
    name: "Sharrann S",
    role: "CAIO / AI Cyber Security Lead",
    focus: "AI Audits, LLM Security & Tool Automation",
    image: "/team/caio.webp",
    initials: "SS",
  },
  {
    name: "Jayasurya R",
    role: "GRC & Compliance Lead",
    focus: "Compliance Audits (ISO 27001, SOC 2, DPDP) & Risk",
    image: "/team/grc.webp",
    initials: "JR",
  },
  {
    name: "Harander S M",
    role: "Chief Growth & Marketing Officer (CGMO)",
    focus: "Client Acquisition, Brand Growth & Marketing",
    image: "/team/ciso.webp",
    initials: "HS",
  },
  {
    name: "Yamini S",
    role: "People & Operations Lead (HR & Team Lead)",
    focus: "Hiring, Onboarding & Team Coordination",
    image: "/team/hr.webp",
    initials: "YS",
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

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM_MEMBERS.map((member, index) => (
            <div
              key={index}
              className="flex flex-col overflow-hidden border border-border bg-surface transition-colors hover:border-accent/60"
            >
              {/* Full-width square image that scales with the card */}
              <div className="relative aspect-square w-full overflow-hidden border-b border-border bg-background">
                {member.image ? (
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    unoptimized
                    className="object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center font-mono text-2xl text-accent">
                    {member.initials}
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-heading text-lg font-medium tracking-tight text-foreground">
                  {member.name}
                </h3>

                <p className="mt-1 font-mono text-xs tracking-wider text-muted uppercase">
                  {member.role}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {member.focus}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}