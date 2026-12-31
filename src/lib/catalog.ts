import { products } from "@/data/products";
import type { Product } from "@/types/product";

export function getAllProducts(): Product[] {
  return products;
}

export function getProductById(id: number): Product | undefined {
  return products.find((product) => product.id === id);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductBySlugOrId(value: string): Product | undefined {
  const bySlug = getProductBySlug(value);
  if (bySlug) return bySlug;
  const id = Number(value);
  if (Number.isInteger(id)) return getProductById(id);
  return undefined;
}

export function getNewInProducts(): Product[] {
  return sortProducts(products, "Newest");
}

export function getProductsByIds(ids: number[]): Product[] {
  return ids
    .map((id) => getProductById(id))
    .filter((product): product is Product => Boolean(product));
}

export function getCollectionProducts(categorySlug: string): Product[] {
  return products.filter((product) => product.category_slug === categorySlug);
}

export function getPrimaryImage(product: Product): string {
  return product.images[0]?.url ?? "";
}

export function getSalePrice(product: Product): number {
  if (product.discount > 0) {
    return Math.round(product.price * (1 - product.discount / 100) * 100) / 100;
  }
  return product.price;
}

export function searchProducts(query: string): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return products.filter((product) => {
    const haystack = [
      product.name,
      product.category,
      product.description,
      product.fabric,
      ...product.colours.map((colour) => colour.name),
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
}

export type SortKey =
  | "Featured"
  | "Newest"
  | "Price: Low to High"
  | "Price: High to Low";

export function sortProducts(list: Product[], sort: SortKey): Product[] {
  const newest = (a: Product, b: Product) =>
    (b.created_at || "").localeCompare(a.created_at || "") || b.id - a.id;

  return [...list].sort((a, b) => {
    switch (sort) {
      case "Price: Low to High":
        return getSalePrice(a) - getSalePrice(b);
      case "Price: High to Low":
        return getSalePrice(b) - getSalePrice(a);
      case "Newest":
        return newest(a, b);
      default:
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        if (a.featured && b.featured) {
          const aPos = a.featured_position ?? Number.MAX_SAFE_INTEGER;
          const bPos = b.featured_position ?? Number.MAX_SAFE_INTEGER;
          if (aPos !== bPos) return aPos - bPos;
        }
        return newest(a, b);
    }
  });
}

export function getCategories(): { key: string; label: string }[] {
  const map = new Map<string, string>();
  for (const product of products) {
    if (product.category_slug && !map.has(product.category_slug)) {
      map.set(product.category_slug, product.category);
    }
  }
  const categories = [{ key: "all", label: "All" }];
  for (const [key, label] of map) {
    categories.push({ key, label });
  }
  return categories;
}
