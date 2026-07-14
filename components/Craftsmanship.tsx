import Container from "./Container";
import { Reveal, Stagger } from "@/lib/animations";

export default function Craftsmanship() {
  return (
    <section className="bg-[#F8F6F2]">
      <Container className="flex min-h-[100dvh] flex-col justify-center py-32">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center lg:gap-24">
          <div>
            <Stagger animation="fade-up">
              <p className="mb-8 text-[12px] uppercase tracking-[0.55em] text-[#7B6653]">
                Craftsmanship
              </p>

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

              <p className="mt-10 max-w-[440px] text-lg leading-8">
                Every piece takes shape slowly, by hand. No two garments are
                ever alike — each one carries the rhythm, patience, and
                technique of the artisan who made it, never rushed, never
                replicated by machine.
              </p>
            </Stagger>
          </div>

          <Reveal animation="fade-right" delay={0.2}>
            <div className="mx-auto aspect-[3/4] w-full max-w-[420px] bg-[#DED5C7] lg:mx-0 lg:max-w-none" />
          </Reveal>
        </div>

        {/* rootMargin="0px": this is the last element on the page, so the
            default bottom-shrunk margin (used elsewhere to reveal slightly
            ahead of full visibility) would never be reachable — there's no
            further scroll to push it past that margin. */}
        <Reveal animation="fade-up" delay={0.4} rootMargin="0px">
          <p className="mt-20 text-center text-[12px] uppercase tracking-[0.4em] text-[#7B6653] lg:mt-28">
            Handwoven in Peru.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
