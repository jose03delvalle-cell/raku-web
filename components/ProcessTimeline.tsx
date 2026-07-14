import Container from "./Container";
import { Reveal, DISTANCE, DURATION } from "@/lib/animations";

const STEPS = [
  {
    title: "Shearing",
    description:
      "Alpacas are shorn once a year, by hand, without harm. Only the softest fiber — from the neck and shoulders — is set aside for baby alpaca.",
  },
  {
    title: "Sorting & Cleaning",
    description:
      "Each fleece is sorted by hand for fineness and natural color, then washed with no synthetic treatments.",
  },
  {
    title: "Hand-Spinning",
    description:
      "Fiber is spun into yarn on a drop spindle, the same method used in these communities for centuries.",
  },
  {
    title: "Natural Color",
    description:
      "Most pieces keep the fiber's natural tone. Baby alpaca grows in over twenty natural shades, so dye is rarely needed.",
  },
  {
    title: "Hand-Knitting",
    description:
      "Every piece is knit by a single artisan, start to finish — no machines, no assembly line, no two pieces exactly alike.",
  },
  {
    title: "Finishing & Inspection",
    description:
      "Each finished garment is checked by hand before it leaves Puno, for stitch, shape, and softness.",
  },
];

export default function ProcessTimeline() {
  return (
    <section className="bg-[#F8F6F2]">
      <Container className="py-32">
        <div className="mx-auto max-w-[640px] text-center">
          <Reveal animation="fade-up">
            <div className="mb-8 flex items-center justify-center gap-4">
              <span className="h-px w-10 bg-[#A89D90]" />
              <p className="text-[12px] uppercase tracking-[0.55em] text-[#7B6653]">
                From Fiber to Finished Piece
              </p>
              <span className="h-px w-10 bg-[#A89D90]" />
            </div>
          </Reveal>

          <Reveal animation="fade-up" delay={0.15} duration={DURATION.slow} distance={DISTANCE.lg}>
            <h2
              className="leading-[0.95]"
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(2.6rem,4.5vw,4.2rem)",
                fontWeight: 500,
              }}
            >
              How Every Piece Is Made
            </h2>
          </Reveal>

          <Reveal animation="fade-in" delay={0.35} duration={DURATION.slow}>
            <p className="mx-auto mt-8 max-w-[440px] text-lg leading-8">
              Six steps, months apart from each other, and not one of them
              done by machine.
            </p>
          </Reveal>
        </div>

        <ol className="mx-auto mt-24 max-w-[680px] lg:mt-32">
          {STEPS.map((step, index) => (
            <Reveal key={step.title} as="li" animation="fade-up" delay={index * 0.08} distance={DISTANCE.sm}>
              <div className={`flex gap-8 border-[#DED5C7] py-10 ${index > 0 ? "border-t" : ""}`}>
                <p
                  className="w-12 shrink-0 leading-none text-[#A89D90]"
                  style={{ fontFamily: "var(--font-heading)", fontSize: "1.5rem" }}
                >
                  {String(index + 1).padStart(2, "0")}
                </p>

                <div>
                  <h3
                    className="leading-none"
                    style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(1.3rem,1.8vw,1.6rem)", fontWeight: 500 }}
                  >
                    {step.title}
                  </h3>
                  <p className="mt-4 max-w-[480px] text-base leading-7 text-[#4D3A2E]/85">
                    {step.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
