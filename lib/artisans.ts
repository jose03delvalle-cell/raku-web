// Artisan profiles. Photos are real (supplied by the brand); biographies,
// specialties and years are still placeholder — explicitly temporary,
// meant to be replaced once the real stories are documented.

export type Artisan = {
  slug: string;
  name: string;
  community: string;
  region: string;
  years: number;
  specialty: string;
  bio: string;
  photo: string;
};

export const artisans: Artisan[] = [
  {
    slug: "yolanda-quispe",
    name: "Yolanda Quispe",
    community: "Taquile",
    region: "Puno, Peru",
    years: 22,
    specialty: "Backstrap-loom weaving",
    bio: "Yolanda learned to weave from her grandmother before she learned to read. Today she leads a small group of weavers on Taquile, and still finishes every piece herself, start to finish.",
    photo: "/images/artisans/yolanda-quispe.jpg",
  },
  {
    slug: "elena-mamani",
    name: "Elena Mamani",
    community: "Chucuito",
    region: "Puno, Peru",
    years: 15,
    specialty: "Hand-spinning",
    bio: "Elena spins her own yarn on a drop spindle before she ever picks up her needles — a step most workshops skip. She says the yarn knits differently when you've made it yourself.",
    photo: "/images/artisans/elena-mamani.jpg",
  },
  {
    slug: "rosa-huanca",
    name: "Rosa Huanca",
    community: "Islas de los Uros",
    region: "Puno, Peru",
    years: 30,
    specialty: "Chullos and stranded colorwork",
    bio: "Rosa has been knitting for three decades and can no longer say how many chullos she's made. She teaches the traditional four-pointed pattern to anyone in her community who wants to learn.",
    photo: "/images/artisans/rosa-huanca.jpg",
  },
  {
    slug: "delia-apaza",
    name: "Delia Apaza",
    community: "Pomata",
    region: "Puno, Peru",
    years: 18,
    specialty: "Natural dyeing",
    bio: "Delia works mostly with undyed and naturally dyed fiber, sorting each fleece by hand for the subtlest differences in tone. She prefers ponchos and shawls — pieces with room to work slowly.",
    photo: "/images/artisans/delia-apaza.jpg",
  },
  {
    slug: "juana-ccama",
    name: "Juana Ccama",
    community: "Ácora",
    region: "Puno, Peru",
    years: 12,
    specialty: "Gloves and fine detail work",
    bio: "The newest member of the group Yolanda leads, Juana specializes in gloves and fingerless gloves — the finest, slowest work, done one finger at a time.",
    photo: "/images/artisans/juana-ccama.jpg",
  },
];

export function getArtisan(slug: string): Artisan | undefined {
  return artisans.find((a) => a.slug === slug);
}
