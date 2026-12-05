import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { site, storeUrl, telUrl, whatsappUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Joyora",
  description: "How to reach Joyora about products, bulk orders or an order you placed on Meesho.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const wa = whatsappUrl();
  const ways = [
    site.phone && { name: "Phone", value: site.phone, href: telUrl() },
    wa && { name: "WhatsApp", value: "Chat with us", href: wa },
    site.email && { name: "Email", value: site.email, href: `mailto:${site.email}` },
    site.instagram && { name: "Instagram", value: "Follow and message us", href: site.instagram },
    site.mapUrl && { name: "Location", value: `${site.city} — open in Google Maps`, href: site.mapUrl },
  ].filter(Boolean) as { name: string; value: string; href: string }[];

  return (
    <div className="mx-auto max-w-3xl px-5 py-12">
      <Breadcrumbs items={[{ name: "Contact", href: "/contact" }]} />
      <h1 className="mt-4 text-5xl">Contact us</h1>
      <p className="mt-4 text-lg text-night/80">
        For an order you&apos;ve already placed, the quickest help is in the Meesho app under My Orders, where you can track,
        cancel or return it.
      </p>
      {ways.length > 0 ? (
        <ul className="mt-10 divide-y divide-line border-y border-line">
          {ways.map((w) => (
            <li key={w.name} className="flex flex-wrap items-baseline justify-between gap-2 py-5">
              <span className="font-display text-2xl">{w.name}</span>
              <a href={w.href} {...(w.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="text-lg font-semibold text-dusk underline underline-offset-4">
                {w.value}
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-10 text-lg">
          For product questions, message us from any Joyora listing on{" "}
          <a href={storeUrl()} target="_blank" rel="noopener noreferrer" className="font-semibold text-dusk underline underline-offset-4">Meesho</a>.
        </p>
      )}
      <p className="mt-8 text-night/60">
        Joyora, {site.city}, {site.country}
        {site.gstin && <><br />GSTIN {site.gstin}</>}
      </p>
    </div>
  );
}
