import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";
import { usedCategories, usedOccasions, visibleProducts } from "@/lib/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number) => ({ url: absoluteUrl(path), lastModified: now, priority });
  return [
    page("/", 1),
    page("/products", 0.9),
    ...visibleProducts().map((p) => page(`/products/${p.slug}`, 0.8)),
    ...usedCategories().map((c) => page(`/category/${c}`, 0.7)),
    page("/occasions", 0.7),
    ...usedOccasions().map((o) => page(`/occasions/${o}`, 0.6)),
    page("/about", 0.5),
    page("/faq", 0.5),
    page("/contact", 0.4),
    page("/privacy", 0.2),
    page("/terms", 0.2),
  ];
}
