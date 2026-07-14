import Container from "./Container";
import { Reveal, Parallax } from "@/lib/animations";

// No real footage exists yet — this stands in for a silent, looping,
// ambient clip (muted, no controls, no autoplay burst) in the same spirit
// as the placeholder photography used elsewhere. When the real footage is
// ready, this block becomes a <video autoPlay muted loop playsInline>
// filling the same frame.
export default function VideoSection() {
  return (
    // Warm dark brown rather than pure charcoal: still reads as cinematic
    // and moody, but gives the fixed Navbar's "scrolled" charcoal text
    // state (which this section cannot change — Navbar is frozen) a real
    // luminance difference to read against, instead of matching it exactly.
    <section className="relative h-[100dvh] overflow-hidden bg-[#4D3A2E]">
      <Parallax as="div" className="absolute inset-0" distance={16}>
        <div className="absolute inset-0 bg-[#3E3024]" />
      </Parallax>

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_50%,rgba(0,0,0,0),rgba(0,0,0,0.45)_100%)]" />

      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center">
        <Container>
          <Reveal animation="fade-up">
            <div className="mb-8 flex items-center justify-center gap-4">
              <span className="h-px w-10 bg-[#F8F6F2]/40" />
              <p className="text-[12px] uppercase tracking-[0.55em] text-[#F8F6F2]/70">
                In Motion
              </p>
              <span className="h-px w-10 bg-[#F8F6F2]/40" />
            </div>
          </Reveal>

          <Reveal animation="fade-up" delay={0.15} duration={0.9}>
            <h2
              className="mx-auto max-w-[720px] leading-[1.1] text-[#F8F6F2]"
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(2rem,3.6vw,3.2rem)",
                fontWeight: 500,
              }}
            >
              Where the Andes meet the loom.
            </h2>
          </Reveal>

          <Reveal animation="fade-in" delay={0.35}>
            <p className="mx-auto mt-6 max-w-[440px] text-base leading-7 text-[#F8F6F2]/60">
              Footage from Puno, coming soon — the alpaca, the altitude, and
              the hands that turn one into the other.
            </p>
          </Reveal>
        </Container>
      </div>

      <Reveal
        as="div"
        animation="fade-in"
        delay={0.6}
        className="absolute bottom-8 right-8 z-10 flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-[#F8F6F2]/40"
      >
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#F8F6F2]/40" />
        Muted
      </Reveal>
    </section>
  );
}
