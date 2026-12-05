import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import ProductCard from "@/components/ProductCard";
import BuyButton from "@/components/BuyButton";
import { occasions, productsFor, usedOccasions, type OccasionSlug } from "@/lib/products";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return usedOccasions().map((slug) => ({ slug }));
}
const find = (s: string) => (usedOccasions() as string[]).includes(s) ? (s as OccasionSlug) : null;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const o = find((await params).slug);
  if (!o) return {};
  return {
    title: `${occasions[o].name} decoration — lanterns and lights`,
    description: `${occasions[o].blurb} Joyora picks for ${occasions[o].name}, available on Meesho.`,
    alternates: { canonical: `/occasions/${o}` },
  };
}

export default async function OccasionPage({ params }: Props) {
  const o = find((await params).slug);
  if (!o) notFound();
  return (
    <>
      <section className="sky text-white">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <div className="[&_a]:text-white/70 [&_nav]:text-white/70 [&_span]:text-white/80">
            <Breadcrumbs items={[{ name: "Occasions", href: "/occasions" }, { name: occasions[o].name, href: `/occasions/${o}` }]} />
          </div>
          <h1 className="mt-4 text-5xl sm:text-6xl">For {occasions[o].name}</h1>
          <p className="mt-3 max-w-xl text-lg text-white/85">{occasions[o].blurb}</p>
        </div>
      </section>
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {productsFor(o).map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
        <div className="mt-16">
          <BuyButton />
        </div>
      </div>
    </>
  );
}
