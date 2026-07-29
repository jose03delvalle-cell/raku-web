import Image from "next/image";
import Link from "next/link";
import Container from "./Container";
import { Reveal, DISTANCE, DURATION } from "@/lib/animations";
import { products } from "@/lib/products";

export default function Catalog() {
  return (
    <section id="catalog" className="bg-[#F8F6F2]">
      <Container className="py-32">
        <div className="mx-auto max-w-[640px] text-center">
          <Reveal animation="fade-up">
            <div className="mb-8 flex items-center justify-center gap-4">
              <span className="h-px w-10 bg-[#A89D90]" />
              <p className="text-[12px] uppercase tracking-[0.55em] text-[#7B6653]">
                The Catalog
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
              Catalog
            </h2>
          </Reveal>

          <Reveal animation="fade-in" delay={0.35} duration={DURATION.slow}>
            <p className="mx-auto mt-8 max-w-[440px] text-lg leading-8">
              Eleven pieces, each hand-knit to order in Puno.
            </p>
          </Reveal>
        </div>

        <div className="mt-24 grid grid-cols-1 gap-x-10 gap-y-16 sm:grid-cols-2 lg:mt-32 lg:grid-cols-3">
          {products.map((product, index) => (
            <Reveal key={product.slug} animation="fade-up" delay={Math.min(index, 5) * 0.06} distance={DISTANCE.sm}>
              <Link href={`/products/${product.slug}`} className="group block">
                <div className="relative aspect-[4/5] w-full overflow-hidden transition-opacity duration-700 ease-out group-hover:opacity-90">
                  {product.hasPhotography && product.colors[0].main ? (
                    <Image
                      src={product.colors[0].main}
                      alt={product.name}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0" style={{ backgroundColor: product.colors[0].hex }} />
                  )}
                </div>
                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <h3
                    className="leading-none"
                    style={{ fontFamily: "var(--font-heading)", fontSize: "1.25rem", fontWeight: 500 }}
                  >
                    {product.name}
                  </h3>
                  <p className="shrink-0 text-sm text-[#7B6653]">{product.price}</p>
                </div>
                <p className="relative mt-2 inline-block text-[11px] uppercase tracking-[0.28em] text-[#1B1A18]/60">
                  View
                  <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-[#1B1A18]/40 transition-transform duration-700 ease-out group-hover:scale-x-100" />
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
