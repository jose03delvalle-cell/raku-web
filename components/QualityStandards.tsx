import Container from "./Container";
import { Reveal, Stagger, DISTANCE, DURATION } from "@/lib/animations";

const STANDARDS = [
  {
    title: "Hand-Inspected",
    description: "Every garment is checked by hand before it ships — for stitch, shape, and softness.",
  },
  {
    title: "Direct Trade",
    description:
      "We work directly with weaving communities in Puno, paying roughly three times the traditional market rate.",
  },
  {
    title: "100% Baby Alpaca",
    description: "No synthetic blends, no fillers — only the softest grade of fiber, hand-sorted at the source.",
  },
  {
    title: "Made to Last",
    description:
      "Built for years of wear, not a single season — mended and cared for the way handmade pieces deserve.",
  },
];

export default function QualityStandards() {
  return (
    <section className="bg-[#F8F6F2]">
      <Container className="py-32">
        <div className="mx-auto max-w-[640px] text-center">
          <Reveal animation="fade-up">
            <div className="mb-8 flex items-center justify-center gap-4">
              <span className="h-px w-10 bg-[#A89D90]" />
              <p className="text-[12px] uppercase tracking-[0.55em] text-[#7B6653]">
                Quality Standards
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
              How We Guarantee It
            </h2>
          </Reveal>

          <Reveal animation="fade-in" delay={0.35} duration={DURATION.slow}>
            <p className="mx-auto mt-8 max-w-[440px] text-lg leading-8">
              International quality doesn&apos;t come from a certificate on
              the wall. It comes from these four things, every time.
            </p>
          </Reveal>
        </div>

        <div className="mx-auto mt-20 grid max-w-[900px] gap-x-16 gap-y-14 sm:grid-cols-2 lg:mt-28">
          <Stagger animation="fade-up" baseDelay={0.1} step={0.1} distance={DISTANCE.sm}>
            {STANDARDS.map((standard) => (
              <div key={standard.title} className="border-t border-[#DED5C7] pt-6">
                <h3
                  className="leading-none"
                  style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(1.3rem,1.8vw,1.6rem)", fontWeight: 500 }}
                >
                  {standard.title}
                </h3>
                <p className="mt-4 max-w-[380px] text-base leading-7 text-[#4D3A2E]/85">
                  {standard.description}
                </p>
              </div>
            ))}
          </Stagger>
        </div>
      </Container>
    </section>
  );
}
