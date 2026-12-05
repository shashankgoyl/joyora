// ─────────────────────────────────────────────────────────────
//  Joyora — site settings. Edit the values marked ← to go live.
//  Anything left empty ("") is hidden on the site automatically.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Joyora",
  // ← Your real domain once you connect it in Vercel (no trailing slash).
  // Uses NEXT_PUBLIC_SITE_URL if set, otherwise the Vercel production address automatically.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://joyora.in"),
  tagline: "Décor that makes the evening glow",
  description:
    "Joyora is a Delhi décor brand: fairy and curtain lights, sky lanterns and festive décor for homes, weddings and celebrations. Browse the range here and order on Meesho.",
  // ← Link to your Meesho shop page (Meesho app → your shop → Share). Leave "" to use a Meesho search for "Joyora".
  meeshoStoreUrl: "",
  // ← Contact details. Leave "" to hide.
  email: "",
  phone: "+91 89291 55621", // shown on the site; set to "" to hide
  mapUrl: "https://maps.app.goo.gl/v88Xix3nmdcrExvT8", // Google Maps link to your location
  whatsapp: "918929155621", // digits only with country code; "" hides the WhatsApp button
  instagram: "", // full URL, e.g. "https://www.instagram.com/joyora.in"
  city: "Delhi",
  country: "India",
  gstin: "07DMOPG0075A1ZE", // ← shown in the footer; set to "" to hide
  founded: "2026",
  keywords: [
    "home decor",
    "festive decor",
    "decorative lights",
    "sky lanterns",
    "flying sky lanterns",
    "paper sky lanterns for Diwali",
    "curtain lights",
    "LED curtain lights for Diwali",
    "fairy lights for wedding decoration",
    "Diwali decoration lights",
    "New Year party decoration",
    "Joyora",
    "Joyora Meesho",
  ],
};

export const telUrl = () => (site.phone ? `tel:${site.phone.replace(/[^+\d]/g, "")}` : "");

export const meeshoSearchUrl = "https://www.meesho.com/search?q=joyora";
export const storeUrl = () => site.meeshoStoreUrl || meeshoSearchUrl;

export const absoluteUrl = (path = "/") =>
  `${site.url}${path.startsWith("/") ? path : `/${path}`}`;

export const whatsappUrl = (text = "Hi Joyora, I have a question about your products.") =>
  site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}` : "";

export const nav = [
  { href: "/products", label: "Shop" },
  { href: "/occasions", label: "Occasions" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
] as const;
