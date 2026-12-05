import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { occasions, productsFor, usedOccasions } from "@/lib/products";

export const metadata: Metadata = {
  title: "Shop by occasion — Diwali, weddings, New Year and more",
  description: "Find Joyora sky lanterns and lights for Diwali, weddings, New Year, birthdays and Christmas.",
  alternates: { canonical: "/occasions" },
};

export default function OccasionsPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <Breadcrumbs items={[{ name: "Occasions", href: "/occasions" }]} />
      <h1 className="mt-4 text-5xl">Shop by occasion</h1>
      <ul className="mt-10 divide-y divide-line border-y border-line">
        {usedOccasions().map((o) => (
          <li key={o}>
            <Link href={`/occasions/${o}`} className="group flex flex-col gap-1 py-7 sm:flex-row sm:items-baseline sm:justify-between">
              <span className="font-display text-4xl group-hover:text-rani">{occasions[o].name}</span>
              <span className="text-night/70 sm:max-w-sm sm:text-right">
                {occasions[o].blurb} <span className="font-semibold text-dusk">{productsFor(o).length} products</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
