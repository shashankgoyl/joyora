import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import BuyButton from "@/components/BuyButton";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Joyora",
  description: `Joyora is a ${site.city}-based décor brand: curtain and fairy lights, sky lanterns and festive décor, sold across India on Meesho.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-12">
      <Breadcrumbs items={[{ name: "About", href: "/about" }]} />
      <h1 className="mt-4 text-5xl">About Joyora</h1>
      <div className="prose-joy mt-8 text-lg text-night/85">
        <p>
          Joyora is a décor brand from {site.city}. We put together lights and decorative pieces that change how a
          room feels after sunset — curtain and fairy lights for windows and walls, sky lanterns for the big nights,
          and festive décor for the days a home dresses up.
        </p>
        <p>
          We sell through Meesho, so you can order with the checkout you already know, choose cash on delivery where it&apos;s
          offered, and return through Meesho if something isn&apos;t right. This website is where you can see the whole
          range in one place.
        </p>
        <h2>What we care about</h2>
        <ul>
          <li>Products that look as good in your photos as they do in ours.</li>
          <li>Honest listings: the pack size and size you see is what arrives.</li>
          <li>Safe use. Every lantern page has launch tips, because a good night should end well.</li>
        </ul>
        <p>
          Questions? Read the <Link href="/faq">FAQ</Link> or <Link href="/contact">get in touch</Link>.
        </p>
      </div>
      <div className="mt-10">
        <BuyButton />
      </div>
    </div>
  );
}
