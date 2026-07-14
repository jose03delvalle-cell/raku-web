"use client";

import { useState } from "react";
import type { ProductColor } from "@/lib/products";

type ProductGalleryProps = {
  productName: string;
  colors: readonly ProductColor[];
};

// The only interactive piece of a product page: clicking a swatch swaps
// the main placeholder's color, standing in for a real photo swap once
// actual photography exists. Kept as its own small client island — the
// rest of the page stays a server component.
export default function ProductGallery({ productName, colors }: ProductGalleryProps) {
  const [selected, setSelected] = useState(0);
  const color = colors[selected];

  return (
    <div>
      <div className="grid gap-4 lg:grid-cols-[1fr_auto]">
        <div
          className="aspect-[4/5] w-full max-w-[640px] transition-colors duration-500 ease-out lg:aspect-[3/4]"
          style={{ backgroundColor: color.hex }}
        />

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

      <div className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {colors.map((c) => (
          <div key={`gallery-${c.name}`} className="aspect-square w-full" style={{ backgroundColor: c.hex }} />
        ))}
        <div className="aspect-square w-full bg-[#DED5C7]" />
      </div>

      <div className="mt-16">
        <p className="text-[12px] uppercase tracking-[0.55em] text-[#7B6653]">Macro Texture</p>
        <div className="mt-6 aspect-[16/7] w-full" style={{ backgroundColor: color.hex, filter: "brightness(0.92)" }} />
        <p className="mt-4 max-w-[420px] text-sm leading-6 text-[#4D3A2E]/70">
          A close view of the {productName.toLowerCase()}&apos;s stitch —
          real macro photography to follow.
        </p>
      </div>
    </div>
  );
}
