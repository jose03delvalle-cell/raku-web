import Container from "./Container";
import { Reveal, Parallax, DISTANCE, DURATION, PARALLAX } from "@/lib/animations";

export default function Craftsmanship() {
  return (
    <section className="bg-[#F8F6F2]">
      <Container className="flex min-h-[100dvh] flex-col justify-center py-32">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center lg:gap-24">
          <div>
            <Reveal animation="fade-up">
              <p className="mb-8 text-[12px] uppercase tracking-[0.55em] text-[#7B6653]">
                Craftsmanship
              </p>
            </Reveal>

            {/* Same title/paragraph distinction as BrandStatement (grand
                fade-up vs. plain fade-in), but with a tighter stagger step —
                this section reads a touch brisker, more precise. */}
            <Reveal animation="fade-up" delay={0.12} duration={DURATION.slow} distance={DISTANCE.lg}>
              <h2
                className="leading-[0.95]"
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "clamp(2.2rem,3.5vw,3.4rem)",
                  fontWeight: 500,
                }}
              >
                Handcrafted,
                <br />
                one thread
                <br />
                at a time.
              </h2>
            </Reveal>

            <Reveal animation="fade-in" delay={0.28} duration={DURATION.slow}>
              <p className="mt-10 max-w-[440px] text-lg leading-8">
                Every piece takes shape slowly, by hand. No two garments are
                ever alike — each one carries the rhythm, patience, and
                technique of the artisan who made it, never rushed, never
                replicated by machine.
              </p>
            </Reveal>
          </div>

          <Reveal animation="scale-in" delay={0.15}>
            <Parallax distance={PARALLAX.sm}>
              <div className="mx-auto aspect-[3/4] w-full max-w-[420px] bg-[#DED5C7] lg:mx-0 lg:max-w-none" />
            </Parallax>
          </Reveal>
        </div>

        {/* rootMargin="0px": this is the last element on the page, so the
            default bottom-shrunk margin (used elsewhere to reveal slightly
            ahead of full visibility) would never be reachable — there's no
            further scroll to push it past that margin. */}
        <Reveal animation="fade-up" delay={0.3} rootMargin="0px">
          <p className="mt-20 text-center text-[12px] uppercase tracking-[0.4em] text-[#7B6653] lg:mt-28">
            Handwoven in Peru.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
