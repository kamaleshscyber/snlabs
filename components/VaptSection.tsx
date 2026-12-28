const SERVICES = [
  {
    number: "01",
    title: "Vulnerability Analysis",
    description:
      "We inspect your web apps, APIs, and services to spot weak spots before someone else does, then list them in order of what actually matters.",
  },
  {
    number: "02",
    title: "Penetration Testing",
    description:
      "We safely test those weak spots the way a real attacker would, so you know what is genuinely reachable and not just a theoretical warning.",
  },
  {
    number: "03",
    title: "Clear Reporting",
    description:
      "You get a straightforward write-up: what we found, how to reproduce it, and how to fix it written so both developers and non-technical folks can follow.",
  },
];

export default function VaptSection() {
  return (
    <section
      id="vapt"
      className=" bg-background py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          {/* Left Column — Who we are & approach */}
          <div className="lg:col-span-5">
            <h2 className="font-heading text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              What we do.
            </h2>

            <p className="mt-6 text-base leading-relaxed text-muted">
              SN Cyber Labs is a small team of cybersecurity students focused on
              Vulnerability Analysis and Penetration Testing (VAPT). We work
              with businesses to test their apps and services, find real gaps,
              and explain how to fix them clearly.
            </p>

            <p className="mt-4 text-base leading-relaxed text-muted">
              just testing and practical steps
              you can actually use. If you want us to take a look at your
              system, let us know.
            </p>

            <div className="mt-8">
              <a
                href="#contact"
                className="inline-block border border-border bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:bg-surface-hover"
              >
                Request a test
              </a>
            </div>
          </div>

          {/* Right Column — Simple 3-row breakdown */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-border border-y border-border">
              {SERVICES.map((item) => (
                <div
                  key={item.number}
                  className="grid grid-cols-1 gap-3 py-8 sm:grid-cols-12 sm:gap-6"
                >
                  <span className="font-mono text-xs tracking-wider text-accent sm:col-span-2 sm:pt-1">
                    {item.number}
                  </span>

                  <div className="sm:col-span-10">
                    <h3 className="font-heading text-xl font-medium tracking-tight text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}