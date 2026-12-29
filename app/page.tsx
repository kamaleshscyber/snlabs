import Image from "next/image";
import Navbar from "@/components/Navbar";
import VaptSec from "@/components/VaptSection"
import Team from "@/components/TeamSection"
import Project from "@/components/Project"
import Contact from "@/components/Contact"
import Footer from "@/components/Footer"

export default function Home() {
  return (
    <>
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <main>
        {/* Section 01 — Hero */}
        <section
          id="hero"
          className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden"
        >
          {/* Background 3D Render — holds full scale, centers cleanly on resize */}
          <div className="pointer-events-none absolute inset-0 z-0">
            <Image
              src="/hero-laptop.webp"
              alt="SN Cyber Labs hardware visual"
              fill
              unoptimized
              loading="eager"
              sizes="100vw"
              className="object-cover object-[70%_center]"
            />

            {/* Side fades (left behind text, subtle right edge) */}
            <div className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-background via-background/50 to-transparent" />
            <div className="absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-background to-transparent" />

            {/* Subtle bottom fade */}
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-background to-transparent" />
          </div>

          {/* Foreground Content */}
          <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-24">
            <div className="max-w-lg">
              <h1 className="font-heading text-4xl font-medium tracking-tight text-foreground drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]  sm:text-6xl">
                Practical security, built from first principles.
              </h1>
              {/* It did not click for me so
               I just commented it It looks kinda ugly in Mobile
                If you think you can fix it go ahead*/}

              {/* <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
                SN Cyber Labs is an independent cybersecurity team focused on
                understanding how systems break, explaining risks clearly, and
                building real technical work.
              </p> */}

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#vapt"
                  className="bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90"
                >
                  Explore VAPT
                </a>
                <a
                  href="#contact"
                  className="border border-border bg-surface/60 px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent hover:bg-surface"
                >
                  Get in touch
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>

    <VaptSec></VaptSec>
    
    <Team></Team>

    <Project></Project>

    <Contact></Contact>

    <Footer></Footer>
    </>
  );
}