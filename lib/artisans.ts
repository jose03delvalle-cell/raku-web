// Fictional artisan profiles — placeholder biographies, explicitly meant to
// be replaced with the real weavers' stories later. Kept in one place so
// both the "Our Artisans" section and individual product pages can
// reference the same people instead of drifting out of sync.

export type Artisan = {
  slug: string;
  name: string;
  community: string;
  years: number;
  bio: string;
  portraitTone: string;
};

export const artisans: Artisan[] = [
  {
    slug: "yolanda-quispe",
    name: "Yolanda Quispe",
    community: "Taquile, Puno",
    years: 22,
    bio: "Yolanda learned to knit from her grandmother before she learned to read. Today she leads a small group of weavers on Taquile, and still knits every piece herself, start to finish.",
    portraitTone: "#DED5C7",
  },
  {
    slug: "elena-mamani",
    name: "Elena Mamani",
    community: "Chucuito, Puno",
    years: 15,
    bio: "Elena spins her own yarn on a drop spindle before she ever picks up her needles — a step most workshops skip. She says the yarn knits differently when you've made it yourself.",
    portraitTone: "#A89D90",
  },
  {
    slug: "rosa-huanca",
    name: "Rosa Huanca",
    community: "Islas de los Uros, Puno",
    years: 30,
    bio: "Rosa has been knitting for three decades and can no longer say how many chullos she's made. She teaches the traditional four-pointed pattern to anyone in her community who wants to learn.",
    portraitTone: "#7B6653",
  },
  {
    slug: "delia-apaza",
    name: "Delia Apaza",
    community: "Pomata, Puno",
    years: 18,
    bio: "Delia works mostly with undyed fiber, sorting each fleece by hand for the subtlest differences in natural tone. She prefers ponchos and shawls — pieces with room to work slowly.",
    portraitTone: "#4D3A2E",
  },
  {
    slug: "juana-ccama",
    name: "Juana Ccama",
    community: "Ácora, Puno",
    years: 12,
    bio: "The newest member of the group Yolanda leads, Juana specializes in gloves and fingerless gloves — the finest, slowest work, done one finger at a time.",
    portraitTone: "#DED5C7",
  },
];

export function getArtisan(slug: string): Artisan | undefined {
  return artisans.find((a) => a.slug === slug);
}
