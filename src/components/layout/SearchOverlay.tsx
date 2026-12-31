"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { searchProducts, getSalePrice } from "@/lib/catalog";
import { productPath } from "@/lib/product-path";
import { useStore } from "@/components/providers/StoreProvider";

export function SearchOverlay() {
  const { searchOpen, setSearchOpen, formatPrice } = useStore();
  const [query, setQuery] = useState("");
  const results = useMemo(() => searchProducts(query).slice(0, 20), [query]);

  return (
    <div
      className="overlay flex flex-col items-center overflow-y-auto bg-[var(--bg)] px-[var(--gutter)] pb-8 pt-[calc(4.5rem+env(safe-area-inset-top,0px))]"
      data-open={searchOpen}
      role="dialog"
      aria-modal="true"
      aria-label="Search"
      inert={!searchOpen ? true : undefined}
    >
      <button
        type="button"
        aria-label="Close search"
        className="icon-btn absolute right-[max(calc(var(--gutter)-13px),0.25rem)] top-[calc(0.75rem+env(safe-area-inset-top,0px))]"
        onClick={() => setSearchOpen(false)}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
      <form
        role="search"
        className="relative w-full max-w-[600px]"
        onSubmit={(event) => event.preventDefault()}
      >
        <label htmlFor="site-search" className="sr-only">
          Search for a piece
        </label>
        <input
          id="site-search"
          type="search"
          placeholder="Search for a piece..."
          autoComplete="off"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="w-full border-0 border-b border-[var(--text)] bg-transparent py-3 pr-8 text-[clamp(1.2rem,3vw,1.8rem)] outline-none"
          style={{ fontFamily: "var(--serif)" }}
        />
      </form>
      <div className="mt-6 w-full max-w-[600px]">
        {query.trim() ? (
          <ul className="flex flex-col gap-3">
            {results.length === 0 ? (
              <li className="text-center text-[0.9rem] text-[var(--muted)]">No pieces match that search.</li>
            ) : (
              results.map((product) => (
                <li key={product.id}>
                  <Link
                    href={productPath(product)}
                    className="flex items-baseline justify-between gap-4 border-b border-[var(--secondary)] py-3"
                    onClick={() => setSearchOpen(false)}
                  >
                    <span>{product.name}</span>
                    <span className="text-[0.85rem] text-[var(--muted)]">{formatPrice(getSalePrice(product))}</span>
                  </Link>
                </li>
              ))
            )}
          </ul>
        ) : (
          <div className="pt-6 text-center">
            <p className="text-[0.8rem] uppercase tracking-[0.12em] text-[var(--muted)]">Browse</p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link
                href="/shop"
                className="inline-flex min-h-11 items-center border border-[var(--secondary)] px-5 text-[0.78rem] uppercase tracking-[0.14em]"
                onClick={() => setSearchOpen(false)}
              >
                All colours
              </Link>
              <Link
                href="/shop?category=zaria-bubu"
                className="inline-flex min-h-11 items-center border border-[var(--secondary)] px-5 text-[0.78rem] uppercase tracking-[0.14em]"
                onClick={() => setSearchOpen(false)}
              >
                Zaria Bubu
              </Link>
              <Link
                href="/shop?category=sade-bubu"
                className="inline-flex min-h-11 items-center border border-[var(--secondary)] px-5 text-[0.78rem] uppercase tracking-[0.14em]"
                onClick={() => setSearchOpen(false)}
              >
                Sade Bubu
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
