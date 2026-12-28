import Image from "next/image";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <main>
        {/* Section 01 — Hero */}
        <section
          id="hero"
          className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden"
        >
          {/* Background 3D Render — 80% scale, crisp, uncropped */}
          <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-end">
            <div className="relative h-[100%] w-[100%]">
              <Image
                src="/hero-laptop.png"
                alt="SN Cyber Labs hardware visual"
                fill
                unoptimized
                sizes="80vw"
                className="object-contain object-right"
              />
            </div>
          </div>

          {/* Foreground Content */}
          <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-24">
            <div className="max-w-lg">
              <h1 className="font-heading text-4xl font-medium tracking-tight text-foreground sm:text-6xl">
                Practical security, built from first principles.
              </h1>

              <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
                SN Cyber Labs is an independent cybersecurity team focused on
                understanding how systems break, explaining risks clearly, and
                building real technical work.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#vapt"
                  className="bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90"
                >
                  Explore VAPT
                </a>
                <a
                  href="#contact"
                  className="border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent hover:bg-surface"
                >
                  Get in touch
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}