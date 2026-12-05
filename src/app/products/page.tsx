import type { Metadata } from "next";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { categories, productsIn, usedCategories } from "@/lib/products";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "All products — sky lanterns, curtain lights and more",
  description:
    "Every Joyora product in one place: paper sky lanterns, LED curtain lights and festive décor. Open any product to order it on Meesho.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  const cats = usedCategories();
  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <Breadcrumbs items={[{ name: "Products", href: "/products" }]} />
      <h1 className="mt-4 text-5xl">All products</h1>
      <p className="mt-3 max-w-xl text-lg text-night/75">
        Open a product to see the details, then order it on Meesho.
      </p>
      <nav aria-label="Categories" className="mt-6 flex flex-wrap gap-2">
        {cats.map((c) => (
          <a key={c} href={`#${c}`} className="rounded-full border border-line px-4 py-1.5 font-medium hover:border-dusk">
            {categories[c].name}
          </a>
        ))}
      </nav>

      {cats.map((c) => (
        <section key={c} id={c} className="scroll-mt-24 pt-14">
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-line pb-3">
            <h2 className="text-3xl">{categories[c].name}</h2>
            <Link href={`/category/${c}`} className="font-semibold text-dusk hover:text-rani">
              About {categories[c].name.toLowerCase()}
            </Link>
          </div>
          <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {productsIn(c).map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      ))}

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Joyora products",
          itemListElement: cats.flatMap((c) => productsIn(c)).map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: absoluteUrl(`/products/${p.slug}`),
            name: p.name,
          })),
        }}
      />
    </div>
  );
}
