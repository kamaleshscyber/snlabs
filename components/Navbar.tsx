import Link from "next/link";

const NAV_LINKS = [
  { label: "VAPT", href: "#vapt" },
  { label: "Team", href: "#team" },
  { label: "Projects", href: "#projects" },
];

export default function Navbar() {
  return (
    <header className="relative z-10 w-full border-b border-border bg-background">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link
          href="#hero"
          className="font-heading text-sm font-semibold tracking-wider text-foreground uppercase"
        >
          SN Cyber Labs
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="border border-border bg-surface px-4 py-1.5 text-sm text-foreground transition-colors hover:border-accent hover:bg-surface-hover"
        >
          Contact
        </a>
      </div>
    </header>
  );
}