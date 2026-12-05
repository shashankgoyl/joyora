import Link from "next/link";
import BuyButton from "@/components/BuyButton";

export default function NotFound() {
  return (
    <section className="sky text-white">
      <div className="mx-auto max-w-6xl px-5 py-28">
        <h1 className="text-5xl">This page drifted away</h1>
        <p className="mt-4 max-w-md text-lg text-white/85">The link may be old or mistyped. Try the product list instead.</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/products" className="rounded-full border border-white/40 px-6 py-3.5 text-lg font-semibold hover:border-glow hover:text-glow">
            See all products
          </Link>
          <BuyButton />
        </div>
      </div>
    </section>
  );
}
