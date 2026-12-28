import Image from "next/image";

const TEAM_MEMBERS = [
  {
    name: "Kamalesh S",
    role: "Chief Executive Officer (CEO)",
    focus: "Sales, Company Strategy & Final Quality Sign-Off",
    image: "/team/kamalesh.webp",
    initials: "KS",
  },
  {
    name: "Bagatheeshwar A",
    role: "CTO & Product Lead",
    focus: "Security Tool Building, Architecture & Cloud Security",
    image: "/team/bagatheeshwar.webp",
    initials: "BA",
  },
  {
    name: "Saraswathi S",
    role: "Offensive & Bug Bounty Lead",
    focus: "Client Pentesting, Bug Hunting & Red Teaming",
    image: "/team/saraswathi.webp",
    initials: "SS",
  },
  {
    name: "Ragavi S",
    role: "Defensive & Incident Lead",
    focus: "Breach Response, Forensics & Threat Monitoring",
    image: "/team/ragavi.webp",
    initials: "RS",
  },
  {
    name: "Sharrann S",
    role: "CAIO / AI Cyber Security Lead",
    focus: "AI Audits, LLM Security & Tool Automation",
    image: "/team/sharrann.webp",
    initials: "SS",
  },
  {
    name: "Jayasurya R",
    role: "GRC & Compliance Lead",
    focus: "Compliance Audits (ISO 27001, SOC 2, DPDP) & Risk",
    image: "/team/jayasurya.webp",
    initials: "JR",
  },
  {
    name: "Harander S M",
    role: "Chief Growth & Marketing Officer (CGMO)",
    focus: "Client Acquisition, Brand Growth & Marketing",
    image: "/team/harander.webp",
    initials: "HS",
  },
  {
    name: "Yamini S",
    role: "People & Operations Lead (HR & Team Lead)",
    focus: "Hiring, Onboarding & Team Coordination",
    image: "/team/yamini.webp",
    initials: "YS",
  },
  {
    name: "Madhumitha",
    role: "PA to CEO",
    focus: "Executive Coordination & Administrative Support",
    image: "/team/madhumitha.webp",
    initials: "M",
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