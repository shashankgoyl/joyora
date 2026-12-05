import Image from "next/image";
import Link from "next/link";
import Scene3D from "@/components/Scene3D";
import ProductCard from "@/components/ProductCard";
import BuyButton from "@/components/BuyButton";
import JsonLd from "@/components/JsonLd";
import { imageFor } from "@/components/ProductImage";
import {
  categories,
  getProduct,
  occasions,
  productsFor,
  productsIn,
  usedCategories,
  usedOccasions,
  visibleProducts,
} from "@/lib/products";
import { faqs } from "@/lib/faq";

export default function Home() {
  const all = visibleProducts();
  const cats = usedCategories();
  const featured = all.filter((p) => p.featured);
  const shown = (featured.length ? featured : all.slice(0, 3)).sort(
    (a, b) => cats.indexOf(a.category) - cats.indexOf(b.category),
  );
  const curtain = getProduct("green-leaf-curtain-lights-warm-white");

  return (
    <>
      {/* ── Hero: a live 3D evening of lights ── */}
      <section className="relative -mt-16 h-[100svh] min-h-[640px] overflow-hidden bg-deep text-cream">
        <Scene3D
          kind="hero"
          poster="/hero-poster.webp"
          posterMobile="/hero-poster-m.webp"
          alt="Strings of warm fairy lights and paper lanterns glowing against a plum evening sky"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-deep via-deep/40 to-transparent" />
        <div aria-hidden="true" className="pointer-events-none absolute right-[6%] top-[18%] hidden w-[clamp(180px,20vw,300px)] lg:block">
          <div className="absolute inset-[-30%] rounded-full bg-[radial-gradient(circle,rgba(201,160,99,0.32)_0%,rgba(201,160,99,0)_65%)]" />
          <Image src="/brand/emblem.webp" alt="" width={478} height={640} priority className="emblem-float relative h-auto w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.55)]" />
        </div>
        <div className="relative mx-auto flex h-full max-w-6xl flex-col justify-end px-5 pb-16 sm:pb-24">
          <h1 className="glow-text max-w-[14ch] text-[clamp(2.9rem,7.2vw,6.2rem)]">Décor that makes the evening glow</h1>
          <div className="mt-7 flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-md text-lg text-cream/80">
              Fairy lights, curtain lights, sky lanterns and festive décor for homes, weddings and every celebration in
              between. Packed in Delhi, delivered across India through Meesho.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <BuyButton />
              <Link
                href="/products"
                className="rounded-full border border-cream/35 px-7 py-3.5 text-base font-medium tracking-wide hover:border-glow hover:text-glow"
              >
                Explore the collection
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Collections ── */}
      <section className="mx-auto max-w-6xl px-5 pb-8 pt-24">
        <div className="grid gap-6 md:grid-cols-[1fr_1.2fr] md:items-end">
          <h2 className="text-4xl sm:text-5xl">Collections</h2>
          <p className="max-w-md text-night/70 md:justify-self-end">
            Light is the quickest way to change how a room feels. Start with a collection, or browse everything.
          </p>
        </div>
        <div className={`mt-12 grid gap-6 ${cats.length > 1 ? "md:grid-cols-2" : ""}`}>
          {cats.map((c) => {
            const lead = productsIn(c)[0];
            return (
              <Link
                key={c}
                href={`/category/${c}`}
                className="group relative block aspect-[4/3] overflow-hidden rounded-[18px] bg-deep text-cream"
              >
                <Image
                  src={imageFor(lead)}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/55 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7">
                  <h3 className="font-display text-3xl font-normal">{categories[c].name}</h3>
                  <p className="mt-1 max-w-sm text-cream/75">{categories[c].blurb}</p>
                  <p className="mt-3 text-sm font-medium text-glow-soft">
                    {productsIn(c).length} {productsIn(c).length === 1 ? "piece" : "pieces"}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ── Bestsellers ── */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
          <h2 className="text-4xl sm:text-5xl">Most loved</h2>
          <Link href="/products" className="font-medium text-dusk underline decoration-glow underline-offset-[6px] hover:text-rani">
            Shop all {all.length}
          </Link>
        </div>
        <div className="-mx-5 mt-12 flex scroll-pl-5 snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-x-8 sm:gap-y-14 sm:overflow-visible sm:px-0 lg:grid-cols-3">
          {shown.map((p) => (
            <div key={p.slug} className="w-[78%] flex-none snap-start sm:w-auto">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </section>

      {/* ── Curtain lights, live 3D ── */}
      {curtain && (
        <section className="bg-night text-cream">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-24 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] ring-1 ring-white/10">
              <Scene3D kind="curtain" poster="/products/render-curtain.webp" alt="Leaf curtain lights glowing across a window at night" />
            </div>
            <div>
              <p className="text-glow-soft">{categories[curtain.category].name}</p>
              <h2 className="mt-3 text-4xl sm:text-5xl">A window, dressed for the evening</h2>
              <p className="mt-5 text-lg text-cream/75">{curtain.description}</p>
              <ul className="mt-7 divide-y divide-white/10 border-y border-white/10">
                {curtain.highlights.map((h) => (
                  <li key={h} className="py-3 text-cream/85">
                    {h}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <BuyButton product={curtain} />
                <Link href={`/products/${curtain.slug}`} className="font-medium text-glow-soft underline underline-offset-[6px]">
                  Product details
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── Occasions ── */}
      <section className="bg-lilac">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <h2 className="text-4xl sm:text-5xl">Dress up for the occasion</h2>
            <p className="mt-4 max-w-sm text-night/70">From a Diwali balcony to a wedding mandap, pieces picked for the day.</p>
          </div>
          <ul className="border-t border-night/15">
            {usedOccasions().map((o) => (
              <li key={o} className="border-b border-night/15">
                <Link href={`/occasions/${o}`} className="group flex items-baseline justify-between gap-6 py-6">
                  <span className="font-display text-3xl transition-colors group-hover:text-rani sm:text-4xl">{occasions[o].name}</span>
                  <span className="text-right text-sm text-night/60">
                    <span className="hidden sm:inline">{occasions[o].blurb} </span>
                    <span className="whitespace-nowrap font-medium text-dusk">
                      {productsFor(o).length} {productsFor(o).length === 1 ? "piece" : "pieces"}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── How ordering works ── */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <h2 className="text-4xl sm:text-5xl">How ordering works</h2>
        <ol className="mt-14 grid gap-12 md:grid-cols-3 md:gap-10">
          {[
            ["Choose here", "Browse the collection and open the piece you like."],
            ["Order on Meesho", "The button takes you to the product on Meesho. Pay online, or choose cash on delivery where it's offered."],
            ["Delivered to you", "We pack your order in Delhi and Meesho delivers it. Returns go through Meesho too."],
          ].map(([t, d], i) => (
            <li key={t} className="border-t border-line pt-6">
              <span className="font-display text-5xl text-glow">{i + 1}</span>
              <h3 className="mt-4 text-xl">{t}</h3>
              <p className="mt-2 text-night/70">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ── FAQ ── */}
      <section className="border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-24 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <h2 className="text-4xl sm:text-5xl">Good to know</h2>
            <p className="mt-4 text-night/70">
              More on the{" "}
              <Link href="/faq" className="font-medium text-dusk underline decoration-glow underline-offset-[6px]">
                FAQ page
              </Link>
              .
            </p>
          </div>
          <div className="divide-y divide-line border-y border-line">
            {faqs.slice(0, 4).map((f) => (
              <details key={f.q} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden="true" className="text-2xl font-light text-glow transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-prose text-night/75">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Closing: brand sign-off ── */}
      <section className="relative overflow-hidden bg-deep text-cream">
        <Image src="/hero-poster.webp" alt="" fill sizes="100vw" className="object-cover opacity-45" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_70%_at_50%_45%,rgba(20,10,22,0.35)_0%,rgba(20,10,22,0.92)_100%)]" />
        <div className="relative mx-auto flex max-w-3xl flex-col items-center px-5 py-28 text-center">
          <div className="relative w-28 sm:w-36">
            <div aria-hidden="true" className="absolute inset-[-35%] rounded-full bg-[radial-gradient(circle,rgba(201,160,99,0.35)_0%,rgba(201,160,99,0)_65%)]" />
            <Image src="/brand/emblem.webp" alt="Joyora emblem" width={478} height={640} className="emblem-float relative h-auto w-full drop-shadow-[0_24px_30px_rgba(0,0,0,0.55)]" />
          </div>
          <h2 className="mt-10 text-4xl sm:text-6xl">Make tonight one to remember</h2>
          <p className="mt-4 max-w-md text-cream/75">Lights and décor for homes and celebrations, from Joyora in Delhi.</p>
          <div className="mt-8">
            <BuyButton />
          </div>
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.slice(0, 4).map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
    </>
  );
}
