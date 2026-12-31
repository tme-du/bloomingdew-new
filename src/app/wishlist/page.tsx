"use client";

import Image from "next/image";
import Link from "next/link";
import { useStore } from "@/components/providers/StoreProvider";
import { productPath } from "@/lib/product-path";

export default function WishlistPage() {
  const { wishlist, formatPrice, toggleWishlist } = useStore();

  return (
    <div className="container-bd py-[clamp(2rem,5vw,3rem)] pb-[var(--section-y)]">
      <h1 className="mb-2 text-[clamp(2rem,4vw,3rem)]">Your Wishlist</h1>
      <p className="mb-10 text-[0.85rem] text-[var(--muted)]">
        {wishlist.length} {wishlist.length === 1 ? "piece" : "pieces"} saved
      </p>
      {wishlist.length === 0 ? (
        <div className="py-12 text-center">
          <h2 className="mb-3 text-[1.3rem]">Nothing saved yet</h2>
          <p className="mb-6 text-[var(--muted)]">Browse the collection and save pieces you love.</p>
          <Link href="/shop" className="btn-dark">
            Shop All
          </Link>
        </div>
      ) : (
        <div className="product-grid-list">
          {wishlist.map((item) => (
            <article key={item.productId} className="pcard">
              <Link href={item.slug ? productPath(item.slug) : `/products/${item.productId}`}>
                <div className="pcard-media">
                  {item.image ? <Image src={item.image} alt={item.name} fill className="object-cover" sizes="300px" /> : null}
                </div>
                <div className="pcard-body">
                  <h3 className="pcard-name">{item.name}</h3>
                  <p className="pcard-price">{formatPrice(item.priceUsd)}</p>
                </div>
              </Link>
              <button
                type="button"
                className="mt-2 text-[0.75rem] text-[var(--muted)] underline"
                onClick={() => toggleWishlist(item)}
              >
                Remove
              </button>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
