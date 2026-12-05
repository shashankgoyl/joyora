// ─────────────────────────────────────────────────────────────
//  Joyora products. This is the only file you need to edit to
//  add, change or remove a product.
//
//  For each product:
//   • meeshoUrl  ← paste the Meesho link (Meesho app → product → Share).
//                  If empty, the button opens a Meesho search for "Joyora".
//   • image      ← put a photo in /public/products/ and write its path,
//                  e.g. "/products/sky-lanterns-set-of-3.jpg".
//                  If empty, a drawn illustration is shown instead.
//   • price      ← optional. Meesho prices change often, so leaving it
//                  empty shows "See price on Meesho".
//   • hidden     ← true keeps a product off the site without deleting it.
//
//  Catalogs on your Meesho account that still need adding here
//  (names unknown): 328785867, 328781510, 328773035, 290756380, 230968587.
// ─────────────────────────────────────────────────────────────

export type CategorySlug = "decor-lights" | "sky-lanterns" | "festive-decor" | "home-decor" | "everyday";
export type OccasionSlug = "diwali" | "weddings" | "new-year" | "birthdays" | "christmas";
export type Art = "lantern" | "lantern-pair" | "curtain" | "goggles";

export type Product = {
  slug: string;
  name: string;
  short: string; // one line for cards
  description: string; // 2–3 sentences, shown on the product page
  category: CategorySlug;
  occasions: OccasionSlug[];
  highlights: string[];
  details: { label: string; value: string }[];
  meeshoUrl: string;
  image: string;
  art: Art;
  price?: number;
  catalogId?: string;
  hidden?: boolean;
  featured?: boolean;
  safety?: string[];
};

// A category shows on the site only once it has at least one product.
export const categories: Record<CategorySlug, { name: string; blurb: string }> = {
  "decor-lights": {
    name: "Fairy & curtain lights",
    blurb: "LED curtain and fairy lights for windows, walls, mandaps and balconies.",
  },
  "sky-lanterns": {
    name: "Sky lanterns",
    blurb: "Paper lanterns that rise into the night sky — the classic way to end a celebration.",
  },
  "festive-decor": {
    name: "Festive décor",
    blurb: "Pieces that dress the house for Diwali, weddings and parties.",
  },
  "home-decor": {
    name: "Home décor",
    blurb: "Everyday pieces that make a room feel finished.",
  },
  everyday: {
    name: "Everyday essentials",
    blurb: "Useful bits we stock alongside our festive range.",
  },
};

export const occasions: Record<OccasionSlug, { name: string; blurb: string }> = {
  diwali: { name: "Diwali", blurb: "Lanterns for the sky and lights for every window." },
  weddings: { name: "Weddings", blurb: "Warm backdrops for the mandap, stage and photo corner." },
  "new-year": { name: "New Year", blurb: "Count down, then send your wishes up together." },
  birthdays: { name: "Birthdays", blurb: "Easy ways to make a room or a rooftop feel special." },
  christmas: { name: "Christmas", blurb: "Soft warm light for the tree, the window and the night." },
};

const LANTERN_SAFETY = [
  "Launch only in a wide open area, away from buildings, trees, wires, dry grass and airports.",
  "Check local rules first — some cities and states restrict sky lanterns.",
  "Don't launch in wind or rain, and keep water or sand nearby.",
  "Adults only. Keep children and pets at a safe distance.",
];

export const products: Product[] = [
  {
    slug: "premium-paper-sky-lanterns-set-of-3",
    name: "Premium Paper Sky Lanterns (Set of 3)",
    short: "Three flying paper lanterns for festivals and night celebrations.",
    description:
      "A set of three paper sky lanterns that glow warm and rise slowly when lit. Made for the moment everyone gathers outside — Diwali night, a wedding send-off, the first minutes of a new year.",
    category: "sky-lanterns",
    occasions: ["diwali", "weddings", "new-year", "birthdays"],
    highlights: [
      "Pack of 3 lanterns",
      "Paper lanterns that fly like small hot-air balloons",
      "Good for festivals, weddings, anniversaries and birthdays",
    ],
    details: [
      { label: "Pack", value: "3 lanterns" },
      { label: "Material", value: "Paper" },
      { label: "Style ID", value: "TYQLXD42" },
    ],
    meeshoUrl: "",
    image: "",
    art: "lantern",
    catalogId: "232432502",
    featured: true,
    safety: LANTERN_SAFETY,
  },
  {
    slug: "flying-night-sky-lanterns-pack-of-2",
    name: "Flying Night Sky Lanterns (Pack of 2)",
    short: "A multicolour pair of hot-air paper lanterns.",
    description:
      "Two multicolour sky lanterns for a smaller celebration — a pair to launch together on Diwali, Christmas, New Year or a birthday night.",
    category: "sky-lanterns",
    occasions: ["diwali", "christmas", "new-year", "birthdays"],
    highlights: ["Pack of 2 lanterns", "Multicolour paper", "Works as a hot-air balloon when lit"],
    details: [
      { label: "Pack", value: "2 lanterns" },
      { label: "Colour", value: "Multicolour" },
      { label: "SKU", value: "SKYLAN902" },
    ],
    meeshoUrl: "",
    image: "",
    art: "lantern-pair",
    catalogId: "228820976",
    featured: true,
    safety: LANTERN_SAFETY,
  },
  {
    slug: "green-leaf-curtain-lights-warm-white",
    name: "Green Leaf Curtain Lights — Warm White",
    short: "LED fairy curtain lights with green leaves, 3 m × 10 strands.",
    description:
      "Ten strands of warm white LED fairy lights wound with green leaves, hanging as a 3-metre curtain. Put them across a window, behind a bed, on a balcony grille or as a photo backdrop at a wedding.",
    category: "decor-lights",
    occasions: ["diwali", "weddings", "christmas", "birthdays"],
    highlights: [
      "3 m wide, 10 hanging strands",
      "Warm white LEDs with green leaf vines",
      "For windows, walls, balconies and backdrops",
    ],
    details: [
      { label: "Size", value: "3 m × 10 strands" },
      { label: "Light colour", value: "Warm white" },
      { label: "Style ID", value: "Leafcurtain1" },
    ],
    meeshoUrl: "",
    image: "",
    art: "curtain",
    catalogId: "604760149",
    featured: true,
  },
  {
    slug: "transparent-safety-goggles",
    name: "Transparent Safety Goggles",
    short: "Clear, free-size goggles for riding, lab and workshop use.",
    description:
      "Clear unisex safety goggles that keep dust and debris out of your eyes on a bike ride, in a lab or at a workbench. Free size, sold as a single pair or a pack of two.",
    category: "everyday",
    occasions: [],
    highlights: ["Transparent lens", "Unisex, free size", "Single pair or pack of 2"],
    details: [
      { label: "Lens", value: "Transparent" },
      { label: "Size", value: "Free size" },
    ],
    meeshoUrl: "",
    image: "",
    art: "goggles",
    hidden: true, // not part of the décor range; set to false to show it
  },
];

export const visibleProducts = () => products.filter((p) => !p.hidden);
export const getProduct = (slug: string) => visibleProducts().find((p) => p.slug === slug);
export const productsIn = (c: CategorySlug) => visibleProducts().filter((p) => p.category === c);
export const productsFor = (o: OccasionSlug) => visibleProducts().filter((p) => p.occasions.includes(o));
export const usedCategories = () =>
  (Object.keys(categories) as CategorySlug[]).filter((c) => productsIn(c).length > 0);
export const usedOccasions = () =>
  (Object.keys(occasions) as OccasionSlug[]).filter((o) => productsFor(o).length > 0);
