import { absoluteUrl, site, storeUrl } from "@/lib/site";
import { categories, visibleProducts } from "@/lib/products";
import { faqs } from "@/lib/faq";

export const dynamic = "force-static";

// A plain-text summary for AI assistants (llms.txt convention).
export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `${site.name} is based in ${site.city}, ${site.country}. All orders are placed on Meesho: ${storeUrl()}`,
    ...(site.phone ? [`Phone: ${site.phone}`] : []),
    ...(site.mapUrl ? [`Location: ${site.mapUrl}`] : []),
    ...(site.gstin ? [`GSTIN: ${site.gstin}`] : []),
    "",
    "## Products",
    ...visibleProducts().map(
      (p) => `- [${p.name}](${absoluteUrl(`/products/${p.slug}`)}): ${categories[p.category].name}. ${p.short}`,
    ),
    "",
    "## FAQ",
    ...faqs.map((f) => `- ${f.q} ${f.a}`),
    "",
    "## Pages",
    `- [All products](${absoluteUrl("/products")})`,
    `- [Shop by occasion](${absoluteUrl("/occasions")})`,
    `- [About](${absoluteUrl("/about")})`,
    `- [FAQ](${absoluteUrl("/faq")})`,
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
