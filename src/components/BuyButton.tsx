import { storeUrl } from "@/lib/site";
import type { Product } from "@/lib/products";

/** Sends the shopper to the product on Meesho (or a Meesho search for Joyora if no link yet). */
export default function BuyButton({
  product,
  size = "lg",
  className = "",
}: {
  product?: Product;
  size?: "lg" | "sm";
  className?: string;
}) {
  const href = product?.meeshoUrl || storeUrl();
  const label = product ? (product.meeshoUrl ? "Buy on Meesho" : "Find it on Meesho") : "Shop on Meesho";
  const sizing = size === "lg" ? "px-7 py-3.5 text-base" : "px-5 py-2 text-sm";
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-glow font-medium tracking-wide text-night transition-colors hover:bg-glow-soft active:translate-y-px ${sizing} ${className}`}
    >
      {label}
      <span className="sr-only"> (opens Meesho in a new tab)</span>
    </a>
  );
}
