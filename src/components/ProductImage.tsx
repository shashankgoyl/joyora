import Image from "next/image";
import type { Product } from "@/lib/products";

/** Real photo if one is set in products.ts, otherwise the 3D render for that kind of product. */
export const imageFor = (p: Product) => p.image || `/products/render-${p.art}.webp`;

export default function ProductImage({ product, priority = false, sizes }: { product: Product; priority?: boolean; sizes: string }) {
  return (
    <Image
      src={imageFor(product)}
      alt={product.image ? product.name : `3D illustration of ${product.name}`}
      fill
      sizes={sizes}
      priority={priority}
      className="object-cover"
    />
  );
}
