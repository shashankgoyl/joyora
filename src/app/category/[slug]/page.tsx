import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import ProductCard from "@/components/ProductCard";
import { categories, productsIn, usedCategories, type CategorySlug } from "@/lib/products";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return usedCategories().map((slug) => ({ slug }));
}
const find = (s: string) => (usedCategories() as string[]).includes(s) ? (s as CategorySlug) : null;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = find((await params).slug);
  if (!c) return {};
  return {
    title: `${categories[c].name} by Joyora`,
    description: `${categories[c].blurb} Shop Joyora ${categories[c].name.toLowerCase()} on Meesho.`,
    alternates: { canonical: `/category/${c}` },
  };
}

export default async function CategoryPage({ params }: Props) {
  const c = find((await params).slug);
  if (!c) notFound();
  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <Breadcrumbs items={[{ name: "Products", href: "/products" }, { name: categories[c].name, href: `/category/${c}` }]} />
      <h1 className="mt-4 text-5xl">{categories[c].name}</h1>
      <p className="mt-3 max-w-xl text-lg text-night/75">{categories[c].blurb}</p>
      <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {productsIn(c).map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </div>
  );
}
