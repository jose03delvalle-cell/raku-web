// Catalog data — placeholder photography (color-tinted blocks) standing in
// for real product photos. Price is intentionally fixed at "$0.00" across
// the board per the brand's explicit instruction not to invent pricing.

export type ProductColor = {
  name: string;
  hex: string;
};

export type Product = {
  slug: string;
  name: string;
  category: string;
  price: string;
  shortDescription: string;
  description: string;
  knitTime: string;
  artisanSlug: string;
  colors: [ProductColor, ProductColor, ProductColor];
};

// The same three natural, undyed alpaca tones across the whole catalog —
// reused from the existing palette rather than inventing new colors, and
// consistent with "Our Fiber": baby alpaca rarely needs dye at all.
const NATURAL_COLORS: [ProductColor, ProductColor, ProductColor] = [
  { name: "Natural Ivory", hex: "#F1ECE5" },
  { name: "Alpaca Stone", hex: "#A89D90" },
  { name: "Deep Umber", hex: "#4D3A2E" },
];

const MATERIAL = "100% Baby Alpaca, hand-sheared and hand-spun.";
const PROCESS = "Hand-knit by a single artisan, start to finish — no machines, no assembly line.";
const TEXTURE = "Soft against the skin from the first wear, with no break-in period.";

export const products: Product[] = [
  {
    slug: "sweater",
    name: "Sweater",
    category: "Knitwear",
    price: "$0.00",
    shortDescription: "A closer-to-the-skin piece in a classic silhouette.",
    description:
      "A closer-to-the-skin piece, knit in a classic silhouette that asks for nothing but time. Baby alpaca holds warmth without ever feeling heavy, made to be worn daily for years, not seasons.",
    knitTime: "Approximately 6 days of hand-knitting.",
    artisanSlug: "yolanda-quispe",
    colors: NATURAL_COLORS,
  },
  {
    slug: "cardigan",
    name: "Cardigan",
    category: "Knitwear",
    price: "$0.00",
    shortDescription: "An open layer for the hours between seasons.",
    description:
      "An open layer for the hours between seasons, knit with a gentle drape that softens with every wear. Simple lines, left to the yarn to do the talking.",
    knitTime: "Approximately 7 days of hand-knitting.",
    artisanSlug: "elena-mamani",
    colors: NATURAL_COLORS,
  },
  {
    slug: "poncho",
    name: "Poncho",
    category: "Outerwear",
    price: "$0.00",
    shortDescription: "The oldest silhouette in the Andes.",
    description:
      "The oldest silhouette in the Andes, unchanged because it never needed changing. Woven in one continuous piece, worn the same way for generations.",
    knitTime: "Approximately 9 days of hand-knitting.",
    artisanSlug: "delia-apaza",
    colors: NATURAL_COLORS,
  },
  {
    slug: "cape",
    name: "Cape",
    category: "Outerwear",
    price: "$0.00",
    shortDescription: "A structured layer for evenings.",
    description:
      "A structured layer for evenings, cut with the same unhurried hand as everything else we make. Warmth with a little more architecture.",
    knitTime: "Approximately 8 days of hand-knitting.",
    artisanSlug: "delia-apaza",
    colors: NATURAL_COLORS,
  },
  {
    slug: "scarf",
    name: "Scarf",
    category: "Accessories",
    price: "$0.00",
    shortDescription: "A single length of yarn, wrapped soft.",
    description:
      "A single length of yarn, wrapped soft around the coldest months. Often the first piece our artisans ever learn to knit.",
    knitTime: "Approximately 3 days of hand-knitting.",
    artisanSlug: "juana-ccama",
    colors: NATURAL_COLORS,
  },
  {
    slug: "gloves",
    name: "Gloves",
    category: "Accessories",
    price: "$0.00",
    shortDescription: "Full coverage, hand-shaped finger by finger.",
    description:
      "Full coverage, hand-shaped finger by finger. Slower to knit than almost anything else we make, and it shows.",
    knitTime: "Approximately 2 days of hand-knitting.",
    artisanSlug: "juana-ccama",
    colors: NATURAL_COLORS,
  },
  {
    slug: "fingerless-gloves",
    name: "Fingerless Gloves",
    category: "Accessories",
    price: "$0.00",
    shortDescription: "Warmth for hands that still need to work.",
    description:
      "Warmth for the hands that still need to work. A quieter, more practical cousin of the full glove.",
    knitTime: "Approximately 2 days of hand-knitting.",
    artisanSlug: "juana-ccama",
    colors: NATURAL_COLORS,
  },
  {
    slug: "chullo",
    name: "Chullo",
    category: "Headwear",
    price: "$0.00",
    shortDescription: "The traditional Andean cap, kept true to its origin.",
    description:
      "The traditional Andean cap, kept true to its origin — earflaps, top knot, and all. Reinterpreted only enough to travel beyond the highlands.",
    knitTime: "Approximately 4 days of hand-knitting.",
    artisanSlug: "rosa-huanca",
    colors: NATURAL_COLORS,
  },
  {
    slug: "beanie",
    name: "Beanie",
    category: "Headwear",
    price: "$0.00",
    shortDescription: "A simple, close-fit cap for daily wear.",
    description:
      "A simple, close-fit cap for daily wear, knit dense enough to hold its shape through a whole winter.",
    knitTime: "Approximately 2 days of hand-knitting.",
    artisanSlug: "rosa-huanca",
    colors: NATURAL_COLORS,
  },
  {
    slug: "shawl",
    name: "Shawl",
    category: "Accessories",
    price: "$0.00",
    shortDescription: "A wide, soft wrap knit for draping.",
    description:
      "A wide, soft wrap knit for draping rather than wearing — over the shoulders, over a chair, over a doorway. Slow work that stays useful long after it's finished.",
    knitTime: "Approximately 5 days of hand-knitting.",
    artisanSlug: "elena-mamani",
    colors: NATURAL_COLORS,
  },
  {
    slug: "accessories",
    name: "Accessories",
    category: "Accessories",
    price: "$0.00",
    shortDescription: "Small pieces, shaped by the same unhurried hands.",
    description:
      "Small pieces, shaped by the same unhurried hands as everything else — the offcuts of a craft that wastes nothing.",
    knitTime: "Approximately 1 to 3 days of hand-knitting.",
    artisanSlug: "yolanda-quispe",
    colors: NATURAL_COLORS,
  },
];

export const PRODUCT_MATERIAL = MATERIAL;
export const PRODUCT_PROCESS = PROCESS;
export const PRODUCT_TEXTURE = TEXTURE;

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
