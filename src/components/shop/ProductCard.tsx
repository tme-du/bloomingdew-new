"use client";

import Image from "next/image";
import Link from "next/link";
import { getPrimaryImage, getSalePrice } from "@/lib/catalog";
import { productPath } from "@/lib/product-path";
import { useStore } from "@/components/providers/StoreProvider";
import type { Product } from "@/types/product";

export function ProductCard({
  product,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  const { formatPrice, toggleWishlist, isWishlisted } = useStore();
  const image = getPrimaryImage(product);
  const saved = isWishlisted(product.id);

  return (
    <article className="pcard">
      <Link href={productPath(product)} className="block">
        <div className="pcard-media">
          {product.video_url ? (
            <video
              className="pcard-video"
              src={product.video_url}
              poster={image}
              muted
              loop
              playsInline
              autoPlay
              preload="metadata"
              aria-label={`${product.name} studio preview`}
            />
          ) : image ? (
            <Image
              src={image}
              alt={product.name}
              fill
              sizes="(max-width: 767px) 50vw, (max-width: 1099px) 33vw, 300px"
              className="pcard-img"
              priority={priority}
            />
          ) : (
            <span className="flex h-full items-center justify-center text-[0.65rem] uppercase tracking-[0.15em] text-[var(--muted)]">
              Photo coming soon
            </span>
          )}
        </div>
        <div className="pcard-body">
          <div className="min-w-0">
            <h3 className="pcard-name">{product.name}</h3>
          </div>
          <p className="pcard-price">{formatPrice(getSalePrice(product))}</p>
        </div>
      </Link>
      <button
        type="button"
        className="heart-btn"
        aria-pressed={saved}
        aria-label={`${saved ? "Remove" : "Save"} ${product.name} ${saved ? "from" : "to"} wishlist`}
        onClick={() =>
          toggleWishlist({
            productId: product.id,
            slug: product.slug,
            name: product.name,
            priceUsd: getSalePrice(product),
            category: product.category,
            image,
          })
        }
      >
        <span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill={saved ? "#C9A882" : "none"}
            stroke={saved ? "#C9A882" : "#2C2C2C"}
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </span>
      </button>
    </article>
  );
}
