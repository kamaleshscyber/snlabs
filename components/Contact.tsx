"use client";

import { useState } from "react";
import { Check, Copy, ArrowUpRight, MessageCircle, Mail } from "lucide-react";

const EMAIL = "kamaleshscyber@gmail.com";
// Replace with your team's real WhatsApp number (country code + number, no + or spaces)
const WHATSAPP_NUMBER = "919566197003";

const TOPICS = [
  "Test a web app or API",
  "General security question",
  "Not sure where to start",
];

export default function ContactSection() {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [note, setNote] = useState("");
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const fullMessage = `Hi SN Cyber Labs,

Topic: ${topic}${note.trim() ? `\n\n${note.trim()}` : ""}`;

  // Opens WhatsApp directly with the message pre-filled
  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    fullMessage
  )}`;

  // Opens Gmail compose in the browser instead of relying on a desktop mail app
  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    EMAIL
  )}&su=${encodeURIComponent(topic)}&body=${encodeURIComponent(fullMessage)}`;

  return (
    <section id="contact" className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          {/* Left Column — Direct-to-Human */}
          <div className="lg:col-span-5">
            <h2 className="font-heading text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              Let&apos;s talk.
            </h2>

            <p className="mt-4 text-base leading-relaxed text-muted">
              Tell us what you built. We&apos;ll tell you what&apos;s worth
              testing—no sales pitch, no jargon.
            </p>

            {/* Copy-to-click email */}
            <div className="mt-8 flex items-center justify-between gap-4 border border-border bg-surface px-4 py-3">
              <span className="truncate font-mono text-sm text-foreground">
                {EMAIL}
              </span>
              <button
                type="button"
                onClick={handleCopy}
                aria-label="Copy email address"
                className="inline-flex shrink-0 items-center gap-1.5 text-xs text-muted transition-colors hover:text-foreground"
              >
                {copied ? (
                  <>
                    <Check size={14} className="text-accent" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy size={14} />
                    Copy
                  </>
                )}
              </button>
            </div>

            {/* Direct human channels */}
            <div className="mt-6 flex flex-wrap gap-6 text-sm text-muted">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
              >
                WhatsApp <ArrowUpRight size={14} />
              </a>
              <a
                href={gmailHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
              >
                Email <ArrowUpRight size={14} />
              </a>
              <a
                href="http://www.linkedin.com/in/sn-cyberlabs-008299330"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
              >
                LinkedIn <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          {/* Right Column — Simple Message Handoff */}
          <div className="lg:col-span-7">
            <div className="border border-border bg-surface p-6 sm:p-8">
              <div>
                <p className="font-mono text-xs tracking-wider text-muted uppercase">
                  What&apos;s this about?
                </p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {TOPICS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setTopic(item)}
                      className={`border px-4 py-2 text-sm transition-colors ${
                        topic === item
                          ? "border-accent bg-accent/10 text-foreground"
                          : "border-border bg-background text-muted hover:border-accent/60 hover:text-foreground"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

            <div className="mt-6">
                <label
                  htmlFor="contact-note"
                  className="block font-mono text-xs tracking-wider text-muted uppercase"
                >
                  Short note (optional)
                </label>
                <p className="mt-1.5 text-xs text-muted">
                  Whatever you type here gets pre-filled into WhatsApp or Gmail
                  when you click below, you hit send yourself.
                </p>
                <textarea
                  id="contact-note"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="A line or two about what you're building..."
                  className="mt-3 w-full resize-none border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted/60 focus:border-accent focus:outline-none"
                />
              </div>

              <div className="mt-8">
                <p className="mb-3 text-xs text-muted">
                  Choose where to continue the conversation:
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
                  >
                    <MessageCircle size={15} />
                    Send on WhatsApp
                  </a>
                  <a
                    href={gmailHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent"
                  >
                    <Mail size={15} />
                    Open in Gmail
                  </a>
                </div>
                </div>
              </div>
          </div>
        </div>
      </div>
    </section>
  );
}