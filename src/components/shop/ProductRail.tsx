"use client";

import { ProductCard } from "@/components/shop/ProductCard";
import type { Product } from "@/types/product";

export function ProductRail({ products }: { products: Product[] }) {
  return (
    <div className="rail" tabIndex={0} role="group">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
