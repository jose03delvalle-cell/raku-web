"use client";

import { useState } from "react";
import Image from "next/image";
import type { ProductColor } from "@/lib/products";

type ProductGalleryProps = {
  productName: string;
  colors: readonly ProductColor[];
  hasPhotography: boolean;
};

// The only interactive piece of a product page: clicking a swatch swaps
// the main photo to that color's real photography. When no photography
// exists yet for a product (hasPhotography: false), every color renders as
// a plain tinted block instead — an honest placeholder, not a fabricated
// photo standing in for one.
export default function ProductGallery({ productName, colors, hasPhotography }: ProductGalleryProps) {
  const [selected, setSelected] = useState(0);
  const color = colors[selected];

  return (
    <div>
      <div className="grid gap-4 lg:grid-cols-[1fr_auto]">
        <div className="relative aspect-[3/4] w-full max-w-[640px] overflow-hidden bg-[#DED5C7]">
          {hasPhotography && color.main ? (
            <Image
              key={color.main}
              src={color.main}
              alt={`${productName} — ${color.name}`}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover transition-opacity duration-500 ease-out"
            />
          ) : (
            <div
              className="absolute inset-0 transition-colors duration-500 ease-out"
              style={{ backgroundColor: color.hex }}
            />
          )}
        </div>

        <div className="flex gap-3 lg:flex-col">
          {colors.map((c, index) => (
            <button
              key={c.name}
              type="button"
              onClick={() => setSelected(index)}
              aria-label={c.name}
              aria-pressed={index === selected}
              className="group flex items-center gap-3"
            >
              <span
                className={`h-8 w-8 rounded-full border transition-all duration-300 ${
                  index === selected ? "border-[#1B1A18] scale-110" : "border-[#1B1A18]/20"
                }`}
                style={{ backgroundColor: c.hex }}
              />
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#4D3A2E]/70 lg:hidden">
                {c.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      <p className="mt-4 text-[12px] uppercase tracking-[0.2em] text-[#7B6653]">
        {color.name}
      </p>

      {hasPhotography && (color.model || (color.gallery && color.gallery.length > 0)) && (
        <div className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-3">
          {color.model && (
            <div className="relative aspect-square w-full overflow-hidden bg-[#DED5C7]">
              <Image
                src={color.model}
                alt={`${productName} worn — ${color.name}`}
                fill
                sizes="33vw"
                className="object-cover"
              />
            </div>
          )}
          {color.gallery?.map((src) => (
            <div key={src} className="relative aspect-square w-full overflow-hidden bg-[#DED5C7]">
              <Image src={src} alt={`${productName} — ${color.name}`} fill sizes="33vw" className="object-cover" />
            </div>
          ))}
        </div>
      )}

      {!hasPhotography && (
        <p className="mt-8 max-w-[380px] text-sm leading-6 text-[#4D3A2E]/60">
          Photography for this piece is still in progress — the color above
          is a true swatch, not a finished photo.
        </p>
      )}

      <div className="mt-16">
        <p className="text-[12px] uppercase tracking-[0.55em] text-[#7B6653]">Macro Texture</p>
        {hasPhotography && color.main ? (
          // A real close-up, not a separate macro photoshoot: the same
          // photo, scaled and repositioned to read as a detail crop —
          // an honest, standard technique when dedicated macro shots
          // don't exist yet for every colorway.
          <div
            className="mt-6 aspect-[16/7] w-full bg-cover bg-center"
            style={{ backgroundImage: `url(${color.main})`, backgroundSize: "230%" }}
          />
        ) : (
          <div className="mt-6 aspect-[16/7] w-full" style={{ backgroundColor: color.hex, filter: "brightness(0.92)" }} />
        )}
      </div>
    </div>
  );
}
