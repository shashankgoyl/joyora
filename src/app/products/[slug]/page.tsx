import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import BuyButton from "@/components/BuyButton";
import ProductCard from "@/components/ProductCard";
import ProductImage, { imageFor } from "@/components/ProductImage";
import Tilt from "@/components/Tilt";
import JsonLd from "@/components/JsonLd";
import { categories, getProduct, occasions, productsIn, visibleProducts } from "@/lib/products";
import { absoluteUrl, site, whatsappUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return visibleProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  const url = `/products/${p.slug}`;
  return {
    title: p.name,
    description: `${p.description} Order Joyora ${p.name} on Meesho.`.slice(0, 300),
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: `${p.name} | ${site.name}`,
      description: p.short,
      images: [{ url: imageFor(p), alt: p.name }],
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const related = productsIn(p.category).filter((r) => r.slug !== p.slug).slice(0, 3);
  const wa = whatsappUrl(`Hi Joyora, I have a question about ${p.name}.`);

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <Breadcrumbs
        items={[
          { name: "Products", href: "/products" },
          { name: categories[p.category].name, href: `/category/${p.category}` },
          { name: p.name, href: `/products/${p.slug}` },
        ]}
      />

      <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <Tilt max={5}>
            <div className="relative aspect-square overflow-hidden rounded-[36px] bg-night shadow-[0_40px_80px_-40px_rgba(26,18,64,0.7)]">
              <ProductImage product={p} priority sizes="(min-width: 1024px) 50vw, 92vw" />
            </div>
          </Tilt>
          {!p.image && <p className="mt-3 text-sm text-night/55">3D illustration. See real product photos on Meesho.</p>}
        </div>

        <div>
          <Link href={`/category/${p.category}`} className="font-semibold text-haze hover:text-dusk">
            {categories[p.category].name}
          </Link>
          <h1 className="mt-2 text-4xl sm:text-5xl">{p.name}</h1>
          <p className="mt-4 text-lg text-night/80">{p.description}</p>

          <p className="mt-6 text-2xl font-semibold text-dusk">
            {p.price ? `₹${p.price}` : "See today's price on Meesho"}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <BuyButton product={p} />
            {wa && (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="font-semibold text-dusk underline underline-offset-4">
                Ask us on WhatsApp
              </a>
            )}
          </div>
          <p className="mt-3 text-sm text-night/60">Ordering, payment, delivery and returns are handled by Meesho.</p>

          <h2 className="mt-10 text-2xl">Highlights</h2>
          <ul className="mt-3 space-y-2">
            {p.highlights.map((h) => (
              <li key={h} className="flex gap-3">
                <span aria-hidden="true" className="mt-2.5 h-2 w-2 flex-none rounded-full bg-glow" />
                {h}
              </li>
            ))}
          </ul>

          <h2 className="mt-8 text-2xl">Details</h2>
          <dl className="mt-3 divide-y divide-line border-y border-line">
            {p.details.map((d) => (
              <div key={d.label} className="flex justify-between gap-4 py-2.5">
                <dt className="text-night/65">{d.label}</dt>
                <dd className="text-right font-medium">{d.value}</dd>
              </div>
            ))}
            <div className="flex justify-between gap-4 py-2.5">
              <dt className="text-night/65">Brand</dt>
              <dd className="font-medium">Joyora</dd>
            </div>
          </dl>

          {p.occasions.length > 0 && (
            <>
              <h2 className="mt-8 text-2xl">Good for</h2>
              <p className="mt-3 flex flex-wrap gap-2">
                {p.occasions.map((o) => (
                  <Link key={o} href={`/occasions/${o}`} className="rounded-full bg-lilac px-4 py-1.5 font-medium hover:bg-line">
                    {occasions[o].name}
                  </Link>
                ))}
              </p>
            </>
          )}

          {p.safety && (
            <aside className="mt-8 rounded-3xl border-2 border-glow/60 bg-glow-soft/30 p-5">
              <h2 className="text-xl">Before you launch</h2>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-night/85">
                {p.safety.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </aside>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-24">
          <h2 className="text-3xl">More {categories[p.category].name.toLowerCase()}</h2>
          <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <ProductCard key={r.slug} product={r} />
            ))}
          </div>
        </section>
      )}

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: p.name,
          description: p.description,
          url: absoluteUrl(`/products/${p.slug}`),
          image: absoluteUrl(imageFor(p)),
          brand: { "@type": "Brand", name: site.name },
          category: categories[p.category].name,
          ...(p.catalogId ? { sku: p.catalogId } : {}),
          ...(p.price && p.meeshoUrl
            ? {
                offers: {
                  "@type": "Offer",
                  url: p.meeshoUrl,
                  price: p.price,
                  priceCurrency: "INR",
                  availability: "https://schema.org/InStock",
                  seller: { "@type": "Organization", name: site.name },
                },
              }
            : {}),
        }}
      />
    </div>
  );
}
