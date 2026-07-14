import Image from "next/image";
import Container from "./Container";

export default function Hero() {
  return (
    <section className="relative h-[100dvh] overflow-hidden">
      <Image
        src="/images/hero-raku.png"
        alt="Artesana peruana tejiendo"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[82%_center]"
      />

      {/* Directed light, not a blanket dim: a faint top/bottom grade for the
          nav and scroll cue, plus a shadow pooled only behind the copy — the
          artisan on the right stays lit exactly as the photograph made her. */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/40" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_46%_50%_at_26%_47%,rgba(0,0,0,0.52),rgba(0,0,0,0)_72%)]" />

      <div className="relative z-10 flex h-full flex-col">
        <Container className="flex flex-1 items-center px-16! lg:px-24! xl:px-32!">
          <div
            className="max-w-[480px] text-left"
            style={{
              textShadow: "0 1px 2px rgba(0,0,0,0.65), 0 6px 24px rgba(0,0,0,0.35)",
            }}
          >
            <div className="hero-fade-in hero-fade-in-1 mb-6! flex items-center gap-4">
              <span className="h-px w-8 bg-white/40" />
              <p className="text-[11px] uppercase tracking-[0.5em] text-white/75">
                Handmade in Peru
              </p>
            </div>

            <h1
              className="hero-fade-in hero-fade-in-2 text-white"
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(2.3rem,4.3vw,3.8rem)",
                fontWeight: 400,
                lineHeight: 1.25,
                letterSpacing: "-0.01em",
              }}
            >
              Every thread
              <br />
              tells a story.
            </h1>

            <p className="hero-fade-in hero-fade-in-3 mt-7! max-w-[320px] text-[16px] leading-7 tracking-wide text-white/85">
              Ancestral craftsmanship, made for generations.
            </p>

            <a
              href="#"
              className="hero-fade-in hero-fade-in-4 group relative mt-11! inline-flex items-center text-white/90 transition-colors duration-700 hover:text-white focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-8 focus-visible:outline-white/70"
              style={{
                fontFamily: "var(--font-heading)",
                fontStyle: "italic",
                fontSize: "19px",
                fontWeight: 400,
              }}
            >
              <span className="relative pb-1!">
                Discover RAKU
                <span className="absolute inset-x-0 -bottom-0 h-px origin-left scale-x-0 bg-white/70 transition-transform duration-700 ease-out group-hover:scale-x-100" />
              </span>
            </a>
          </div>
        </Container>

        <div className="hero-fade-in hero-fade-in-4 flex justify-center pb-10!">
          <div className="hero-scroll-track relative h-10 w-px overflow-hidden bg-white/20">
            <span className="hero-scroll-dot absolute inset-x-0 top-0 h-3 bg-white/70" />
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#F8F6F2] to-transparent" />
    </section>
  );
}
