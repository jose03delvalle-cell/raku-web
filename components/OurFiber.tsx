import Image from "next/image";
import Container from "./Container";
import { Reveal, Parallax, Stagger, DISTANCE, DURATION, PARALLAX } from "@/lib/animations";

const FACTS = [
  { value: "Once a year", label: "Sheared by hand" },
  { value: "18–22 microns", label: "Fiber fineness" },
  { value: "4,000m", label: "Altitude of origin" },
];

export default function OurFiber() {
  return (
    <section className="bg-[#F8F6F2]">
      <Container className="py-32">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center lg:gap-24">
          <div>
            <Reveal animation="fade-up">
              <p className="text-[12px] uppercase tracking-[0.55em] text-[#7B6653]">
                The Fiber
              </p>
            </Reveal>

            <Reveal animation="fade-up" delay={0.12} duration={DURATION.slow} distance={DISTANCE.lg}>
              <h2
                className="mt-4 leading-[0.95]"
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "clamp(2.2rem,3.5vw,3.4rem)",
                  fontWeight: 500,
                }}
              >
                Baby Alpaca,
                <br />
                explained.
              </h2>
            </Reveal>

            <Reveal animation="fade-in" delay={0.28} duration={DURATION.slow}>
              <p className="mt-8 max-w-[460px] text-lg leading-8">
                Baby alpaca isn&apos;t the animal&apos;s age — it&apos;s the
                grade of fiber, the softest and finest, taken from the first
                shearing. Softer than merino, warmer than most wool, and
                naturally hypoallergenic, with no lanolin to irritate the
                skin.
              </p>
            </Reveal>

            <Reveal animation="fade-in" delay={0.4} duration={DURATION.slow}>
              <p className="mt-5 max-w-[460px] text-lg leading-8">
                Our alpacas graze above 4,000 meters in the highlands around
                Puno, sheared once a year without harm. What we can&apos;t
                use for baby alpaca goes to coarser, sturdier pieces —
                nothing from the fleece is wasted.
              </p>
            </Reveal>

            {/* Stagger renders no wrapper of its own (a Fragment), so its
                three Reveal-wrapped children land directly as the grid's
                three cells — the className belongs on this outer div, not
                on Stagger itself. */}
            <div className="mt-14 grid grid-cols-3 gap-6">
              <Stagger animation="fade-up" baseDelay={0.55} step={0.1}>
                {FACTS.map((fact) => (
                  <div key={fact.label}>
                    <p
                      className="leading-none text-[#1B1A18]"
                      style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(1.1rem,1.6vw,1.5rem)" }}
                    >
                      {fact.value}
                    </p>
                    <p className="mt-2 text-[11px] uppercase tracking-[0.2em] text-[#7B6653]">
                      {fact.label}
                    </p>
                  </div>
                ))}
              </Stagger>
            </div>
          </div>

          <div>
            <Reveal animation="scale-in" delay={0.15}>
              <Parallax distance={PARALLAX.base}>
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <Image
                    src="/images/fiber/spinning.jpg"
                    alt="An artisan hand-spinning alpaca fiber in the Puno highlands"
                    fill
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </Parallax>
            </Reveal>

            <div className="mt-6 grid grid-cols-2 gap-6">
              <Reveal animation="fade-in" delay={0.3}>
                <div className="relative aspect-square w-full overflow-hidden">
                  <Image
                    src="/images/fiber/macro-1.jpg"
                    alt="Macro detail of hand-knit baby alpaca texture"
                    fill
                    sizes="(min-width: 1024px) 22vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
              <Reveal animation="fade-in" delay={0.38}>
                <div className="relative aspect-square w-full overflow-hidden">
                  <Image
                    src="/images/fiber/macro-2.jpg"
                    alt="Macro detail of hand-knit baby alpaca texture"
                    fill
                    sizes="(min-width: 1024px) 22vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
