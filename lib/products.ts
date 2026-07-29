// Catalog data. Photography is real where the brand supplied it (noted per
// product via `hasPhotography`); four pieces — Cape, Chullo, Shawl,
// Accessories — have no real photography yet and fall back to a plain,
// clearly-not-a-photo color block instead of a fabricated image. Every
// other field marked "temporary" below (knit time, artisan attribution)
// is explicitly a placeholder, coherent but replaceable.
//
// Price is intentionally fixed at "$0.00" across the board per the
// brand's explicit instruction not to invent pricing.

export type ProductColor = {
  name: string;
  hex: string;
  main?: string;
  model?: string;
  gallery?: string[];
};

export type Product = {
  slug: string;
  name: string;
  category: string;
  price: string;
  shortDescription: string;
  description: string;
  characteristics: string[];
  benefits: string[];
  knitStyle: string;
  texture: string;
  warmthLevel: string;
  feel: string;
  knitTime: string;
  artisanSlug: string;
  colors: ProductColor[];
  hasPhotography: boolean;
};

export const products: Product[] = [
  {
    slug: "sweater",
    name: "Sweater",
    category: "Knitwear",
    price: "$0.00",
    shortDescription: "A closer-to-the-skin piece in a classic silhouette.",
    description:
      "A closer-to-the-skin piece, knit in a classic silhouette that asks for nothing but time. Baby alpaca holds warmth without ever feeling heavy, made to be worn daily for years, not seasons. Each colorway is knit to its own pattern, so no two are ever quite alike — the same imperfection you'd find in any piece made entirely by hand.",
    characteristics: [
      "Ribbed cuffs and hem for lasting shape",
      "Mid-weight, 3-ply hand-spun yarn",
      "Cable or plain stockinette body, depending on colorway",
    ],
    benefits: [
      "Warm without bulk — layers cleanly under a coat",
      "Softens with every wash instead of pilling",
      "Breathable enough for daily indoor wear",
    ],
    knitStyle: "Hand-knit, cable or stockinette (varies by color)",
    texture: "Dense and springy, smooth to the touch",
    warmthLevel: "High — comfortable from roughly 5–15°C",
    feel: "Soft against bare skin from the first wear, no itch",
    knitTime: "Approximately 6 days of hand-knitting.",
    artisanSlug: "yolanda-quispe",
    hasPhotography: true,
    colors: [
      {
        name: "Natural Ivory",
        hex: "#F1ECE5",
        main: "/images/products/sweater/ivory-main.jpg",
        model: "/images/products/sweater/ivory-model.jpg",
      },
      {
        name: "Deep Umber",
        hex: "#4D3A2E",
        main: "/images/products/sweater/umber-main.jpg",
        model: "/images/products/sweater/umber-model.jpg",
        gallery: ["/images/products/sweater/umber-model-alt.jpg"],
      },
      {
        name: "Dusty Rose",
        hex: "#B98D82",
        main: "/images/products/sweater/rose-main.jpg",
        model: "/images/products/sweater/rose-model.jpg",
      },
    ],
  },
  {
    slug: "cardigan",
    name: "Cardigan",
    category: "Knitwear",
    price: "$0.00",
    shortDescription: "An open layer for the hours between seasons.",
    description:
      "An open layer for the hours between seasons, knit with a gentle drape that softens with every wear. Cable-knit throughout and finished with wood buttons, it asks to be worn open as often as closed — simple lines, left to the yarn to do the talking.",
    characteristics: [
      "Wood or horn buttons, hand-sewn",
      "Cable-knit body with a relaxed, dropped shoulder",
      "Ribbed collar, cuffs, and hem",
    ],
    benefits: [
      "Layers over almost anything, indoors or out",
      "Ages gracefully — the cable texture hides everyday wear",
      "Open-front cut makes it easy to regulate warmth through the day",
    ],
    knitStyle: "Hand-knit cable, hand-finished buttonholes",
    texture: "Textured cable knit, slightly nubby",
    warmthLevel: "Medium-high — an outer layer more than a base layer",
    feel: "Soft with a rustic hand from the cable texture",
    knitTime: "Approximately 7 days of hand-knitting.",
    artisanSlug: "elena-mamani",
    hasPhotography: true,
    colors: [
      {
        name: "Camel",
        hex: "#B08D5D",
        main: "/images/products/cardigan/camel-main.jpg",
        model: "/images/products/cardigan/camel-model.jpg",
      },
    ],
  },
  {
    slug: "poncho",
    name: "Poncho",
    category: "Outerwear",
    price: "$0.00",
    shortDescription: "The oldest silhouette in the Andes.",
    description:
      "The oldest silhouette in the Andes, unchanged because it never needed changing. Knit in one continuous piece with a simple V-neck opening and a striped border, it drapes rather than fits — worn the same way for generations, over anything, by anyone.",
    characteristics: [
      "Single-piece construction, no shoulder seams",
      "V-neck opening, finished raw edge",
      "Woven stripe border in a contrasting natural tone",
    ],
    benefits: [
      "One relaxed size drapes well on most frames",
      "Goes over a sweater or on its own",
      "A traditional shape that doesn't date with trends",
    ],
    knitStyle: "Flat hand-knit panel, whip-stitched sides",
    texture: "Brushed, with a soft halo",
    warmthLevel: "High — covers torso and arms loosely, blocks wind well",
    feel: "Soft with a light brushed texture",
    knitTime: "Approximately 9 days of hand-knitting.",
    artisanSlug: "delia-apaza",
    hasPhotography: true,
    colors: [
      {
        name: "Camel",
        hex: "#BFA57C",
        main: "/images/products/poncho/camel-main.jpg",
        model: "/images/products/poncho/camel-model.jpg",
      },
    ],
  },
  {
    slug: "cape",
    name: "Cape",
    category: "Outerwear",
    price: "$0.00",
    shortDescription: "A structured layer for evenings.",
    description:
      "A structured layer for evenings, cut with the same unhurried hand as everything else we make. Closer to a coat than a wrap, with a cleaner shoulder line than a poncho — warmth with a little more architecture.",
    characteristics: [
      "Closed shoulder line for a more tailored drape",
      "Double-faced knit for structure",
      "Dropped hem, single closure at the neck",
    ],
    benefits: [
      "An alternative to a coat for transitional weather",
      "Structured enough to wear over tailoring",
      "Easy to layer without adding bulk at the arms",
    ],
    knitStyle: "Double-faced hand-knit",
    texture: "Dense and structured",
    warmthLevel: "Medium-high",
    feel: "Substantial, with real body",
    knitTime: "Approximately 8 days of hand-knitting.",
    artisanSlug: "delia-apaza",
    hasPhotography: false,
    colors: [
      { name: "Natural Ivory", hex: "#F1ECE5" },
      { name: "Alpaca Stone", hex: "#A89D90" },
      { name: "Deep Umber", hex: "#4D3A2E" },
    ],
  },
  {
    slug: "scarf",
    name: "Scarf",
    category: "Accessories",
    price: "$0.00",
    shortDescription: "A single length of yarn, wrapped soft.",
    description:
      "A single length of yarn, wrapped soft around the coldest months. Often the first piece our artisans ever learn to knit, and still one of the most-worn — long enough to double-wrap, finished with a generous fringe.",
    characteristics: [
      "Fringed edges, hand-tied",
      "Generous length for double-wrapping",
      "Herringbone or twill weave, depending on colorway",
    ],
    benefits: [
      "Lightweight warmth that layers under any coat",
      "Versatile styling — wrap, drape, or loop",
      "Pairs with the rest of the collection by design",
    ],
    knitStyle: "Woven twill, brushed finish",
    texture: "Brushed, soft drape",
    warmthLevel: "Medium — an accessory layer, not a base layer",
    feel: "Soft with a light fuzzy halo",
    knitTime: "Approximately 3 days of hand-knitting.",
    artisanSlug: "juana-ccama",
    hasPhotography: true,
    colors: [
      {
        name: "Natural Tan",
        hex: "#C9B79C",
        main: "/images/products/scarf/tan-main.jpg",
        model: "/images/products/scarf/tan-model.jpg",
      },
      {
        name: "Rust",
        hex: "#9C4A32",
        main: "/images/products/scarf/rust-main.jpg",
        model: "/images/products/scarf/rust-model.jpg",
      },
    ],
  },
  {
    slug: "gloves",
    name: "Gloves",
    category: "Accessories",
    price: "$0.00",
    shortDescription: "Full coverage, hand-shaped finger by finger.",
    description:
      "Full coverage, hand-shaped finger by finger. Slower to knit than almost anything else we make, and it shows in the fit — snug at the wrist, roomy enough at the knuckle to move freely.",
    characteristics: [
      "Ribbed cuff for a snug wrist",
      "Seamless fingers, knit in the round",
      "Fitted hand shape, not boxy",
    ],
    benefits: [
      "Warmth without sacrificing dexterity",
      "No bulky seams inside the palm",
      "Fitted enough to wear under a coat sleeve",
    ],
    knitStyle: "Fine-gauge, circular hand-knit",
    texture: "Dense, smooth knit",
    warmthLevel: "High",
    feel: "Snug, warm without any lining",
    knitTime: "Approximately 2 days of hand-knitting.",
    artisanSlug: "juana-ccama",
    hasPhotography: true,
    colors: [
      {
        name: "Charcoal",
        hex: "#4A4642",
        main: "/images/products/gloves/charcoal-main.jpg",
        model: "/images/products/gloves/charcoal-model.jpg",
      },
    ],
  },
  {
    slug: "fingerless-gloves",
    name: "Fingerless Gloves",
    category: "Accessories",
    price: "$0.00",
    shortDescription: "Warmth for hands that still need to work.",
    description:
      "Warmth for the hands that still need to work. A quieter, more practical cousin of the full glove, knit with a patterned yoke in the fair-isle tradition and left open at the fingertip on purpose.",
    characteristics: [
      "Fair-isle patterned band at the knuckle",
      "Open fingertips, ribbed wrist",
      "Two-tone stranded colorwork",
    ],
    benefits: [
      "Keeps hands warm without losing dexterity",
      "Works for phones, tools, and everyday tasks",
      "A distinctive pattern most machine knits can't replicate",
    ],
    knitStyle: "Fair-isle stranded colorwork, hand-knit",
    texture: "Dense at the cuff, textured pattern band",
    warmthLevel: "Medium-high",
    feel: "Snug with a textured pattern band",
    knitTime: "Approximately 2 days of hand-knitting.",
    artisanSlug: "juana-ccama",
    hasPhotography: true,
    colors: [
      {
        name: "Umber Fair Isle",
        hex: "#6B5642",
        main: "/images/products/fingerless-gloves/brown-main.jpg",
        model: "/images/products/fingerless-gloves/brown-model.jpg",
      },
    ],
  },
  {
    slug: "chullo",
    name: "Chullo",
    category: "Headwear",
    price: "$0.00",
    shortDescription: "The traditional Andean cap, kept true to its origin.",
    description:
      "The traditional Andean cap, kept true to its origin — earflaps, braided ties, and all. Usually knit in stranded colorwork, it's one of the most culturally specific pieces we make, reinterpreted only enough to travel beyond the highlands.",
    characteristics: [
      "Earflaps with braided ties",
      "Stranded colorwork, often a four-pointed pattern",
      "Deep, full-coverage fit",
    ],
    benefits: [
      "Full ear and head coverage in real cold",
      "A genuinely traditional piece, not a reinterpretation in name only",
      "Ties keep it in place in wind",
    ],
    knitStyle: "Circular hand-knit, stranded colorwork",
    texture: "Dense, warm, patterned",
    warmthLevel: "Very high",
    feel: "Snug, fully enclosing",
    knitTime: "Approximately 4 days of hand-knitting.",
    artisanSlug: "rosa-huanca",
    hasPhotography: false,
    colors: [
      { name: "Natural Ivory", hex: "#F1ECE5" },
      { name: "Alpaca Stone", hex: "#A89D90" },
      { name: "Deep Umber", hex: "#4D3A2E" },
    ],
  },
  {
    slug: "beanie",
    name: "Beanie",
    category: "Headwear",
    price: "$0.00",
    shortDescription: "A simple, close-fit cap for daily wear.",
    description:
      "A simple, close-fit cap for daily wear, knit dense enough to hold its shape through a whole winter. The folded ribbed cuff is the only detail it needs.",
    characteristics: [
      "Folded ribbed cuff",
      "Close, structured fit",
      "Minimal woven brand tab",
    ],
    benefits: [
      "Pairs with everything in the collection",
      "Holds its shape wash after wash",
      "Everyday warmth without overheating indoors",
    ],
    knitStyle: "2x2 rib, hand-knit",
    texture: "Dense ribbing",
    warmthLevel: "High",
    feel: "Soft next to the skin, not scratchy at the brow",
    knitTime: "Approximately 2 days of hand-knitting.",
    artisanSlug: "rosa-huanca",
    hasPhotography: true,
    colors: [
      {
        name: "Camel",
        hex: "#B08D5D",
        main: "/images/products/beanie/camel-main.jpg",
        model: "/images/products/beanie/camel-model.jpg",
        gallery: ["/images/products/beanie/camel-alt.jpg", "/images/products/beanie/camel-model-alt.jpg"],
      },
      {
        name: "Alpaca Grey",
        hex: "#B7B2AC",
        main: "/images/products/beanie/grey-main.jpg",
        model: "/images/products/beanie/grey-model.jpg",
      },
    ],
  },
  {
    slug: "shawl",
    name: "Shawl",
    category: "Accessories",
    price: "$0.00",
    shortDescription: "A wide, soft wrap knit for draping.",
    description:
      "A wide, soft wrap knit for draping rather than wearing — over the shoulders, over a chair, over a doorway. A looser gauge than the rest of the collection, so it stays light despite its size.",
    characteristics: [
      "Generous width for full-shoulder coverage",
      "Loose, open gauge",
      "Finished or fringed edge, depending on run",
    ],
    benefits: [
      "Doubles as a throw when it's not being worn",
      "Light enough for cool evenings, not just winter",
      "One size, endlessly re-drapeable",
    ],
    knitStyle: "Loose-gauge hand-knit",
    texture: "Soft, open drape",
    warmthLevel: "Medium",
    feel: "Light and soft",
    knitTime: "Approximately 5 days of hand-knitting.",
    artisanSlug: "elena-mamani",
    hasPhotography: false,
    colors: [
      { name: "Natural Ivory", hex: "#F1ECE5" },
      { name: "Alpaca Stone", hex: "#A89D90" },
    ],
  },
  {
    slug: "accessories",
    name: "Accessories",
    category: "Accessories",
    price: "$0.00",
    shortDescription: "Small pieces, shaped by the same unhurried hands.",
    description:
      "Small pieces, shaped by the same unhurried hands as everything else — the offcuts of a craft that wastes nothing. What's in this category changes with what the fleece gives us that season.",
    characteristics: [
      "Made from the same fiber grade as the main collection",
      "Small-batch, changes with available material",
      "No two runs identical",
    ],
    benefits: [
      "A lower-commitment way to try the brand",
      "Nothing from the fleece goes to waste",
      "Makes a simple, considered gift",
    ],
    knitStyle: "Varies by piece",
    texture: "Varies by piece",
    warmthLevel: "Varies by piece",
    feel: "Consistent with the rest of the collection",
    knitTime: "Approximately 1 to 3 days of hand-knitting.",
    artisanSlug: "yolanda-quispe",
    hasPhotography: false,
    colors: [
      { name: "Natural Ivory", hex: "#F1ECE5" },
      { name: "Alpaca Stone", hex: "#A89D90" },
      { name: "Deep Umber", hex: "#4D3A2E" },
    ],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
