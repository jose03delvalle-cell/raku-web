import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import ProductGallery from "@/components/ProductGallery";
import { Reveal, DISTANCE, DURATION } from "@/lib/animations";
import { getProduct, products } from "@/lib/products";
import { getArtisan } from "@/lib/artisans";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  return { title: product ? product.name : "Product" };
}

const SPECS = (product: ReturnType<typeof getProduct>) =>
  product
    ? [
        { label: "Knit Style", value: product.knitStyle },
        { label: "Texture", value: product.texture },
        { label: "Warmth Level", value: product.warmthLevel },
        { label: "Feel", value: product.feel },
        { label: "Knit Time", value: product.knitTime },
      ]
    : [];

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const artisan = getArtisan(product.artisanSlug);
  const specs = SPECS(product);

  return (
    <>
      <Navbar />

      <main>
        {/* A dark title band, not a photo hero — keeps Navbar's light-text
            state legible without borrowing Hero's own treatment. Warm
            brown rather than pure charcoal for the same reason as
            VideoSection: Navbar's frozen "scrolled" state renders charcoal
            text, which needs a real luminance difference to read against. */}
        <section className="flex min-h-[70dvh] flex-col justify-center bg-[#4D3A2E] text-[#F8F6F2]">
          <Container className="pt-32">
            <Reveal animation="fade-in">
              <Link
                href="/#catalog"
                className="text-[11px] uppercase tracking-[0.3em] text-[#F8F6F2]/50 transition-colors duration-500 hover:text-[#F8F6F2]"
              >
                ← Catalog
              </Link>
            </Reveal>

            <Reveal animation="fade-up" delay={0.12}>
              <p className="mt-10 text-[12px] uppercase tracking-[0.5em] text-[#F8F6F2]/60">
                {product.category}
              </p>
            </Reveal>

            <Reveal animation="fade-up" delay={0.2} duration={DURATION.slow} distance={DISTANCE.lg}>
              <h1
                className="mt-4 leading-[0.95]"
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "clamp(2.8rem,6vw,5rem)",
                  fontWeight: 500,
                }}
              >
                {product.name}
              </h1>
            </Reveal>

            <Reveal animation="fade-in" delay={0.35}>
              <p className="mt-6 text-2xl text-[#F8F6F2]/80" style={{ fontFamily: "var(--font-heading)" }}>
                {product.price}
              </p>
            </Reveal>
          </Container>
        </section>

        <section className="bg-[#F8F6F2]">
          <Container className="py-32">
            <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
              <Reveal animation="fade-in">
                <ProductGallery
                  productName={product.name}
                  colors={product.colors}
                  hasPhotography={product.hasPhotography}
                />
              </Reveal>

              <div>
                <Reveal animation="fade-in" duration={DURATION.slow}>
                  <p className="max-w-[440px] text-lg leading-8">{product.description}</p>
                </Reveal>

                <Reveal animation="fade-in" delay={0.08}>
                  <p className="mt-4 text-[11px] uppercase tracking-[0.25em] text-[#7B6653]">
                    100% Baby Alpaca — hand-sheared, hand-spun, hand-knit
                  </p>
                </Reveal>

                <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-3 sm:grid-cols-2">
                  <Reveal animation="fade-up" delay={0.14} distance={DISTANCE.sm}>
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.25em] text-[#7B6653]">Characteristics</p>
                      <ul className="mt-3 space-y-2">
                        {product.characteristics.map((item) => (
                          <li key={item} className="text-sm leading-6 text-[#4D3A2E]/85">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>

                  <Reveal animation="fade-up" delay={0.2} distance={DISTANCE.sm}>
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.25em] text-[#7B6653]">Benefits</p>
                      <ul className="mt-3 space-y-2">
                        {product.benefits.map((item) => (
                          <li key={item} className="text-sm leading-6 text-[#4D3A2E]/85">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                </div>

                <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2">
                  {specs.map((spec, index) => (
                    <Reveal key={spec.label} animation="fade-up" delay={0.28 + index * 0.05} distance={DISTANCE.sm}>
                      <div className="border-t border-[#DED5C7] pt-5">
                        <p className="text-[11px] uppercase tracking-[0.25em] text-[#7B6653]">{spec.label}</p>
                        <p className="mt-2 text-sm leading-6 text-[#4D3A2E]/85">{spec.value}</p>
                      </div>
                    </Reveal>
                  ))}
                </div>

                {artisan && (
                  <Reveal animation="fade-up" delay={0.6} className="mt-16">
                    <div className="flex items-center gap-5 border-t border-[#DED5C7] pt-8">
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full">
                        <Image src={artisan.photo} alt={artisan.name} fill sizes="64px" className="object-cover" />
                      </div>
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.25em] text-[#7B6653]">
                          Woven by
                        </p>
                        <p className="mt-1" style={{ fontFamily: "var(--font-heading)", fontSize: "1.15rem" }}>
                          {artisan.name} · {artisan.community}, {artisan.region}
                        </p>
                        <p className="mt-0.5 text-[11px] uppercase tracking-[0.2em] text-[#A89D90]">
                          {artisan.specialty} · {artisan.years} years weaving
                        </p>
                      </div>
                    </div>
                    <p
                      className="mt-5 max-w-[440px] text-base leading-7 text-[#4D3A2E]/85"
                      style={{ fontFamily: "var(--font-heading)", fontStyle: "italic" }}
                    >
                      &ldquo;{artisan.bio}&rdquo;
                    </p>
                  </Reveal>
                )}
              </div>
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </>
  );
}
