import type { Product } from "@/types/product";

export function productPath(product: Pick<Product, "slug"> | string): string {
  const slug = typeof product === "string" ? product : product.slug;
  return `/products/${slug}`;
}
