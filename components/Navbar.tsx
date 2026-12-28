"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "VAPT", href: "#vapt" },
  { label: "Team", href: "#team" },
  { label: "Projects", href: "#projects" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="relative z-50 w-full border-b border-border bg-background">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link
          href="#hero"
          onClick={closeMenu}
          className="font-heading text-sm font-semibold tracking-wider text-foreground uppercase"
        >
          SN Cyber Labs
        </Link>

        {/* Desktop Nav */}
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

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden border border-border bg-surface px-4 py-1.5 text-sm text-foreground transition-colors hover:border-accent hover:bg-surface-hover md:inline-block"
          >
            Contact
          </a>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            className="inline-flex h-9 w-9 items-center justify-center border border-border bg-surface text-foreground transition-colors hover:border-accent hover:bg-surface-hover md:hidden"
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Panel — translucent so the laptop bleeds through */}
      <div
        className={`absolute inset-x-0 top-16 overflow-hidden border-b border-border bg-background/60 backdrop-blur-md transition-all duration-300 ease-out md:hidden ${
          isOpen
            ? "max-h-80 opacity-100"
            : "pointer-events-none max-h-0 border-transparent opacity-0"
        }`}
      >
        <nav className="flex flex-col px-6 py-5">
          {NAV_LINKS.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              style={{ transitionDelay: isOpen ? `${index * 60}ms` : "0ms" }}
              className={`border-b border-border/50 py-3 font-heading text-base text-foreground transition-all duration-300 hover:text-accent ${
                isOpen
                  ? "translate-y-0 opacity-100"
                  : "-translate-y-2 opacity-0"
              }`}
            >
              {link.label}
            </a>
          ))}

          <a
            href="#contact"
            onClick={closeMenu}
            style={{
              transitionDelay: isOpen ? `${NAV_LINKS.length * 60}ms` : "0ms",
            }}
            className={`mt-4 inline-block border border-border bg-surface/80 px-4 py-2.5 text-center text-sm font-medium text-foreground transition-all duration-300 hover:border-accent hover:bg-surface-hover ${
              isOpen
                ? "translate-y-0 opacity-100"
                : "-translate-y-2 opacity-0"
            }`}
          >
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}