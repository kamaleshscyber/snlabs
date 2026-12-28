import { ArrowUpRight } from "lucide-react";

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/sncyberlabs2026" },
  { label: "X / Twitter", href: "https://x.com/SNCYBERLABs" },
  { label: "LinkedIn", href: "http://www.linkedin.com/in/sn-cyberlabs-008299330" },
];

export default function Footer() {
  return (
    <footer className="bg-background py-12">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          {/* Left — Brand, Location & Email */}
          <div className="space-y-2">
            <p className="font-mono text-xs font-medium tracking-wider text-foreground uppercase">
              SN Cyber Labs
            </p>
            <p className="text-xs text-muted">
              Chennai, Tamil Nadu, India
            </p>
            <a
              href="mailto:contact@sncyberlabs.in"
              className="block font-mono text-xs text-muted transition-colors hover:text-foreground"
            >
              kamaleshscyber@gmail.com
            </a>
          </div>

          {/* Right — Socials & Copyright */}
          <div className="flex flex-col items-start gap-4 sm:items-end">
            <div className="flex flex-wrap items-center gap-6 text-xs text-muted">
              {SOCIALS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
                >
                  {item.label}
                  <ArrowUpRight size={12} />
                </a>
              ))}
            </div>

            <p className="text-xs text-muted">© 2026 sncyberlabs.in</p>
          </div>
        </div>
      </div>
    </footer>
  );
}