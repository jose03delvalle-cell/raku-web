import NextImage from "next/image";
import Link from "next/link";
import Container from "./Container";
import { Reveal, Parallax, DISTANCE, DURATION, PARALLAX } from "@/lib/animations";

// A discreet, editorial CTA — a text link with an animated underline and a
// small step-forward shift on hover, not a button. Kept as a local helper
// since it's identical across all four blocks below (only the label and
// href differ), and none of that duplication would survive extraction into
// its own file for a single-page site.
function ExploreLink({ label, href }: { label: string; href: string }) {
  return (
    <Link
      href={href}
      className="group relative inline-flex items-center text-[12px] uppercase tracking-[0.32em] text-[#1B1A18]/75 transition-colors duration-500 hover:text-[#1B1A18]"
    >
      <span className="relative pb-1 transition-transform duration-700 ease-out group-hover:translate-x-1">
        {label}
        <span className="absolute inset-x-0 -bottom-0 h-px origin-left scale-x-0 bg-[#1B1A18]/50 transition-transform duration-700 ease-out group-hover:scale-x-100" />
      </span>
    </Link>
  );
}

type ProductRowProps = {
  index: string;
  name: string;
  description: string;
  ctaLabel: string;
  href: string;
  image?: string;
  imageFirst: boolean;
  delay?: number;
};

// One editorial spread: a large photograph and a short block of copy,
// alternating sides per row so the section reads as a magazine layout
// rather than a grid. The image gets its own scroll-linked parallax, kept
// independent of its entrance animation (different elements, no transform
// conflict) — the same composition already used in Craftsmanship. Two of
// the four categories (Chullos, Accessories) have no real photography yet,
// so they fall back to a plain tinted block rather than a fabricated photo.
function ProductRow({ index, name, description, ctaLabel, href, image, imageFirst, delay = 0 }: ProductRowProps) {
  const photo = (
    <Reveal animation="scale-in" delay={delay} className={imageFirst ? "" : "lg:order-2"}>
      <Parallax distance={PARALLAX.base}>
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#DED5C7]">
          {image && (
            <NextImage
              src={image}
              alt={name}
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          )}
        </div>
      </Parallax>
    </Reveal>
  );

  const copy = (
    <div className={imageFirst ? "" : "lg:order-1"}>
      <Reveal animation="fade-up" delay={delay + 0.1} distance={DISTANCE.sm}>
        <p className="text-[12px] tracking-[0.3em] text-[#A89D90]">{index}</p>
      </Reveal>

      <Reveal animation="fade-up" delay={delay + 0.18} duration={DURATION.slow} distance={DISTANCE.lg}>
        <h3
          className="mt-4 leading-[0.95]"
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(1.8rem,2.6vw,2.6rem)",
            fontWeight: 500,
          }}
        >
          {name}
        </h3>
      </Reveal>

      <Reveal animation="fade-in" delay={delay + 0.3} duration={DURATION.slow}>
        <p className="mt-5 max-w-[360px] text-base leading-7 text-[#4D3A2E]/85">
          {description}
        </p>
      </Reveal>

      <Reveal animation="fade-up" delay={delay + 0.4} distance={DISTANCE.sm}>
        <div className="mt-8">
          <ExploreLink label={ctaLabel} href={href} />
        </div>
      </Reveal>
    </div>
  );

  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-24">
      {photo}
      {copy}
    </div>
  );
}

export default function FeaturedCollection() {
  return (
    <section className="bg-[#F8F6F2]">
      <Container className="py-32">
        <div className="mx-auto max-w-[640px] text-center">
          <Reveal animation="fade-up">
            <div className="mb-8 flex items-center justify-center gap-4">
              <span className="h-px w-10 bg-[#A89D90]" />
              <p className="text-[12px] uppercase tracking-[0.55em] text-[#7B6653]">
                Four Essentials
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
              Featured Collection
            </h2>
          </Reveal>

          <Reveal animation="fade-in" delay={0.35} duration={DURATION.slow}>
            <p className="mx-auto mt-8 max-w-[440px] text-lg leading-8">
              Four essential pieces, each shaped slowly by hand — quiet
              materials, considered forms.
            </p>
          </Reveal>
        </div>

        <div className="mt-28 flex flex-col gap-28 lg:mt-40 lg:gap-40">
          <ProductRow
            index="01"
            name="Sweaters"
            description="Hand-knit in undyed alpaca, made to hold warmth without weight."
            ctaLabel="Explore Sweaters"
            href="/products/sweater"
            image="/images/products/sweater/ivory-main.jpg"
            imageFirst
          />

          <ProductRow
            index="02"
            name="Scarves"
            description="One continuous thread, wrapped soft around the coldest months."
            ctaLabel="Explore Scarves"
            href="/products/scarf"
            image="/images/products/scarf/tan-main.jpg"
            imageFirst={false}
          />

          <ProductRow
            index="03"
            name="Chullos"
            description="The traditional Andean cap, kept true to its origin."
            ctaLabel="Explore Chullos"
            href="/products/chullo"
            imageFirst
          />

          <ProductRow
            index="04"
            name="Accessories"
            description="Small pieces, shaped by the same unhurried hands."
            ctaLabel="Explore Accessories"
            href="/products/accessories"
            imageFirst={false}
          />
        </div>
      </Container>
    </section>
  );
}
