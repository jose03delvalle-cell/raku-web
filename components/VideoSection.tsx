import Container from "./Container";
import { Reveal, Parallax } from "@/lib/animations";

// Ambient, silent, looping footage — no controls, no sound, no autoplay
// burst — the least aggressive way to bring motion into the page. Muted
// autoplay is what makes browsers allow it to autoplay at all.
export default function VideoSection() {
  return (
    // Warm dark brown rather than pure charcoal: still reads as cinematic
    // and moody, but gives the fixed Navbar's "scrolled" charcoal text
    // state (which this section cannot change — Navbar is frozen) a real
    // luminance difference to read against, instead of matching it exactly.
    <section className="relative h-[100dvh] overflow-hidden bg-[#4D3A2E]">
      <Parallax as="div" className="absolute inset-0" distance={16}>
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src="/videos/alpacas-highlands.mp4"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        />
      </Parallax>

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_50%,rgba(0,0,0,0.15),rgba(0,0,0,0.55)_100%)]" />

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
              Alpacas grazing above 4,000 meters in the Peruvian highlands —
              before the fiber, before the thread.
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
