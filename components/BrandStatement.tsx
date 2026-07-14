import Container from "./Container";
import { Stagger } from "@/lib/animations";

export default function BrandStatement() {
  return (
    <section className="bg-[#F8F6F2]">
      <Container className="flex min-h-[90dvh] flex-col items-center justify-center py-32 text-center">
        <Stagger animation="fade-up">
          <div className="mb-8 flex items-center justify-center gap-4">
            <span className="h-px w-10 bg-[#A89D90]" />
            <p className="text-[12px] uppercase tracking-[0.55em] text-[#7B6653]">
              Peru · Handcraft · Heritage
            </p>
            <span className="h-px w-10 bg-[#A89D90]" />
          </div>

          <h2
            className="leading-[0.95]"
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(2.6rem,4.5vw,4.2rem)",
              fontWeight: 500,
            }}
          >
            Luxury born
            <br />
            in the Peruvian Andes.
          </h2>

          <p className="mx-auto mt-10 max-w-[560px] text-lg leading-8">
            Every RAKU garment is handcrafted by artisan communities whose
            knowledge has been preserved for generations. We transform
            ancestral craftsmanship into timeless pieces for the modern
            world.
          </p>

          <a
            href="#"
            className="group relative mt-14 inline-flex items-center overflow-hidden border border-[#1B1A18]/30 px-8 py-4 text-[13px] uppercase tracking-[0.28em] text-[#1B1A18] transition-colors duration-700 ease-out hover:border-[#1B1A18] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#1B1A18]/50"
          >
            <span className="absolute inset-0 -translate-x-full bg-[#1B1A18] transition-transform duration-700 ease-out group-hover:translate-x-0" />
            <span className="relative transition-colors duration-700 ease-out group-hover:text-[#F8F6F2]">
              Our Philosophy
            </span>
          </a>
        </Stagger>
      </Container>
    </section>
  );
}
