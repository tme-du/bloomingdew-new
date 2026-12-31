"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ProductCard } from "@/components/shop/ProductCard";
import {
  getCategories,
  sortProducts,
  type SortKey,
} from "@/lib/catalog";
import type { Product } from "@/types/product";

const SORTS: SortKey[] = [
  "Featured",
  "Newest",
  "Price: Low to High",
  "Price: High to Low",
];

export function ShopCatalog({
  products,
  initialCategory,
}: {
  products: Product[];
  initialCategory: string;
}) {
  const categories = [{ key: "new-in", label: "New In" }, ...getCategories()];
  const router = useRouter();
  const pathname = usePathname();
  const category = categories.some((item) => item.key === initialCategory)
    ? initialCategory
    : "all";
  const [sort, setSort] = useState<SortKey>("Featured");

  const filtered = useMemo(() => {
    const list = products.filter((product) => {
      if (category === "all" || category === "new-in") return true;
      if (category === "sale") return product.discount > 0;
      return product.category_slug === category;
    });
    return sortProducts(list, sort);
  }, [products, category, sort]);

  const heading =
    category === "all"
      ? "Every colour"
      : category === "new-in"
        ? "New In"
        : (categories.find((item) => item.key === category)?.label ?? "Every colour");

  function setCategory(next: string) {
    router.replace(next === "all" ? pathname : `${pathname}?category=${encodeURIComponent(next)}`, {
      scroll: false,
    });
  }

  return (
    <div className="container-bd py-[clamp(2rem,5vw,3rem)] pb-[var(--section-y)]">
      <header className="mb-6 border-b border-[var(--secondary)] pb-6">
        <h1 className="mb-2 text-[clamp(2rem,4vw,3rem)]">{heading}</h1>
        <p className="text-[0.85rem] text-[var(--muted)]">
          {filtered.length} {filtered.length === 1 ? "colour" : "colours"}
        </p>
      </header>
      <div className="shop-filters">
        <div className="shop-chips" role="group" aria-label="Filter by category">
          {categories.map((item) => {
            const active = category === item.key;
            return (
              <button
                key={item.key}
                type="button"
                className="shop-chip"
                aria-pressed={active}
                onClick={() => setCategory(item.key)}
                style={{
                  borderColor: active ? "#2C2C2C" : "#E8DDD3",
                  backgroundColor: active ? "#2C2C2C" : "transparent",
                  color: active ? "#FAF7F4" : "#2C2C2C",
                }}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        <div className="flex items-center gap-3">
          <label htmlFor="shop-sort" className="text-[0.75rem] uppercase tracking-[0.1em] text-[var(--muted)]">
            Sort
          </label>
          <select
            id="shop-sort"
            value={sort}
            onChange={(event) => setSort(event.target.value as SortKey)}
            className="min-h-11 border border-[var(--secondary)] bg-[var(--bg)] px-3 text-[0.8rem]"
          >
            {SORTS.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </div>
      </div>
      <h2 className="sr-only">Products</h2>
      {filtered.length === 0 ? (
        <div className="py-20 text-center">
          <p className="mb-4 text-[1.3rem]" style={{ fontFamily: "var(--serif)" }}>
            No pieces here just yet.
          </p>
        </div>
      ) : (
        <div className="product-grid-list">
          {filtered.map((product, index) => (
            <ProductCard key={product.id} product={product} priority={index === 0} />
          ))}
        </div>
      )}
    </div>
  );
}
