import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "Terms for using the Joyora website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-12">
      <Breadcrumbs items={[{ name: "Terms", href: "/terms" }]} />
      <h1 className="mt-4 text-5xl">Terms of use</h1>
      <div className="prose-joy mt-8 text-night/85">
        <p>Last updated: 5 December 2026</p>
        <h2>This website</h2>
        <p>
          This website shows {site.name} products for information. Product photos and descriptions are as accurate as we
          can make them; the Meesho listing is the final word on price, pack size, stock and delivery.
        </p>
        <h2>Buying</h2>
        <p>
          All purchases are made on Meesho and are covered by Meesho&apos;s terms, including its payment, delivery,
          cancellation and return policies. Prices shown here, if any, may differ from the current price on Meesho.
        </p>
        <h2>Safe use</h2>
        <p>
          Sky lanterns involve an open flame. Use them only where local rules allow, in open areas away from buildings,
          trees, power lines and airports, and follow the safety tips on each product page. You are responsible for
          how and where you use them.
        </p>
        <h2>Content</h2>
        <p>
          The {site.name} name, logo, text and images on this site belong to {site.name}. Please don&apos;t copy them for
          commercial use without permission.
        </p>
        <h2>Law</h2>
        <p>These terms are governed by the laws of India, and courts in {site.city} have jurisdiction.</p>
      </div>
    </div>
  );
}
