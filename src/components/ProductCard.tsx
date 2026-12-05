import Link from "next/link";
import ProductImage from "./ProductImage";
import Tilt from "./Tilt";
import { categories, type Product } from "@/lib/products";

export default function ProductCard({ product, dark = false }: { product: Product; dark?: boolean }) {
  return (
    <article className="group relative flex flex-col">
      <Tilt max={5}>
        <div className="relative aspect-[4/5] overflow-hidden rounded-[18px] bg-deep shadow-[0_30px_60px_-32px_rgba(28,16,32,0.55)]">
          <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04]">
            <ProductImage product={product} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 85vw" />
          </div>
        </div>
      </Tilt>
      <div className="mt-5 flex flex-1 flex-col">
        <p className={`text-sm ${dark ? "text-glow-soft/80" : "text-haze"}`}>{categories[product.category].name}</p>
        <h3 className={`mt-1 font-display text-[1.35rem] font-normal leading-snug ${dark ? "text-cream" : ""}`}>
          <Link href={`/products/${product.slug}`} className="after:absolute after:inset-0 hover:text-rani">
            {product.name}
          </Link>
        </h3>
        <p className={`mt-1.5 ${dark ? "text-white/65" : "text-night/70"}`}>{product.short}</p>
        <p className={`mt-3 text-sm font-medium ${dark ? "text-glow" : "text-dusk"}`}>
          {product.price ? `₹${product.price} on Meesho` : "See price on Meesho"}
        </p>
      </div>
    </article>
  );
}
