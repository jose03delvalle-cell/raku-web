import Image from "next/image";
import Container from "./Container";
import { Reveal, Parallax, DISTANCE, DURATION, PARALLAX } from "@/lib/animations";
import { artisans } from "@/lib/artisans";

// Four of the five profiles in lib/artisans — a curated selection for this
// section, keeping the page length reasonable. The full roster still backs
// individual product pages ("woven by...") for variety.
const FEATURED = artisans.slice(0, 4);

export default function OurArtisans() {
  return (
    <section className="bg-[#F8F6F2]">
      <Container className="py-32">
        <div className="mx-auto max-w-[640px] text-center">
          <Reveal animation="fade-up">
            <div className="mb-8 flex items-center justify-center gap-4">
              <span className="h-px w-10 bg-[#A89D90]" />
              <p className="text-[12px] uppercase tracking-[0.55em] text-[#7B6653]">
                The Hands Behind RAKU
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
              Our Artisans
            </h2>
          </Reveal>

          <Reveal animation="fade-in" delay={0.35} duration={DURATION.slow}>
            <p className="mx-auto mt-8 max-w-[440px] text-lg leading-8">
              RAKU has no public founders — only the weavers whose names are
              on every piece we make. These are a few of them.
            </p>
          </Reveal>
        </div>

        <Reveal animation="fade-in" delay={0.2}>
          <div className="relative mt-20 aspect-[21/9] w-full overflow-hidden lg:mt-28">
            <Image
              src="/images/artisans/group.jpg"
              alt="A group of RAKU weavers in Puno"
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <div className="mt-20 flex flex-col gap-28 lg:mt-28 lg:gap-40">
          {FEATURED.map((artisan, index) => {
            const imageFirst = index % 2 === 0;
            const delay = index * 0.05;

            const portrait = (
              <Reveal animation="scale-in" delay={delay} className={imageFirst ? "" : "lg:order-2"}>
                <Parallax distance={PARALLAX.sm}>
                  <div className="relative aspect-[4/5] w-full overflow-hidden">
                    <Image
                      src={artisan.photo}
                      alt={artisan.name}
                      fill
                      sizes="(min-width: 1024px) 45vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                </Parallax>
              </Reveal>
            );

            const copy = (
              <div className={imageFirst ? "" : "lg:order-1"}>
                <Reveal animation="fade-up" delay={delay + 0.1} distance={DISTANCE.sm}>
                  <p className="text-[12px] uppercase tracking-[0.3em] text-[#A89D90]">
                    {artisan.community}, {artisan.region} · {artisan.years} years weaving
                  </p>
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
                    {artisan.name}
                  </h3>
                </Reveal>

                <Reveal animation="fade-up" delay={delay + 0.24} distance={DISTANCE.sm}>
                  <p className="mt-2 text-[12px] uppercase tracking-[0.2em] text-[#7B6653]">
                    {artisan.specialty}
                  </p>
                </Reveal>

                <Reveal animation="fade-in" delay={delay + 0.3} duration={DURATION.slow}>
                  <p
                    className="mt-5 max-w-[420px] text-lg leading-8 text-[#4D3A2E]/85"
                    style={{ fontFamily: "var(--font-heading)", fontStyle: "italic" }}
                  >
                    &ldquo;{artisan.bio}&rdquo;
                  </p>
                </Reveal>
              </div>
            );

            return (
              <div key={artisan.slug} className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-24">
                {portrait}
                {copy}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
