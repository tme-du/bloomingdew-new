"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { MODEL_FIT, SIZE_EXCHANGE } from "@/config/media";
import { SITE } from "@/data/site";
import { getSalePrice } from "@/lib/catalog";
import { trackEvent } from "@/lib/analytics";
import { productPath } from "@/lib/product-path";
import { SHIPPING_PLACEHOLDER_NOTICE, shippingSummaryLines } from "@/lib/shipping";
import { useStore } from "@/components/providers/StoreProvider";
import { ProductReviews } from "@/components/product/ProductReviews";
import { SizeGuideTable } from "@/components/product/SizeGuideTable";
import { PlaceholderNote } from "@/components/ui/PlaceholderNote";
import type { Product } from "@/types/product";

type GalleryItem =
  | { kind: "video"; url: string; poster: string; alt: string }
  | { kind: "image"; url: string; alt: string }
  | { kind: "video-placeholder"; poster: string; alt: string };

function galleryFor(product: Product): GalleryItem[] {
  const images = product.images.map((image) => ({
    kind: "image" as const,
    url: image.url,
    alt: image.alt_text || product.name,
  }));
  if (product.video_url) {
    return [
      {
        kind: "video",
        url: product.video_url,
        poster: product.images[0]?.url ?? "",
        alt: `${product.name} studio preview`,
      },
      ...images,
    ];
  }
  return [
    {
      kind: "video-placeholder",
      poster: product.images[0]?.url ?? "",
      alt: `${product.name} movement video — reshoot needed`,
    },
    ...images,
  ];
}

export function ProductDetail({
  product,
  siblings,
}: {
  product: Product;
  siblings: Product[];
}) {
  const router = useRouter();
  const { addToCart, formatPrice, toggleWishlist, isWishlisted } = useStore();
  const collection = siblings.length > 0 ? siblings : [product];
  const [size, setSize] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);
  const [tab, setTab] = useState<"details" | "care" | "shipping">("details");
  const [guideOpen, setGuideOpen] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [slide, setSlide] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const colours = collection.flatMap((item) =>
    item.colours.filter((colour) => colour.is_available).map((colour) => ({
      ...colour,
      productId: item.id,
      slug: item.slug,
    })),
  );
  const gallery = useMemo(() => galleryFor(product), [product]);
  const price = getSalePrice(product);
  const saved = isWishlisted(product.id);
  const colourName = product.colours.find((colour) => colour.is_available)?.name ?? null;
  const colourId = product.colours.find((colour) => colour.is_available)?.id ?? null;
  const details = [
    product.made_to_order ? `Handmade to order · ${product.lead_time}` : "Ready to ship",
    `Available to order in sizes ${product.sizes.join(", ")}`,
    "Sizes 8–20 can be requested through Made for You",
    product.fabric ? `Fabric: ${product.fabric}` : null,
    "Made in Lagos, Nigeria",
  ].filter((line): line is string => Boolean(line));
  const care = [
    product.fabric ? `Fabric: ${product.fabric}` : null,
    ...product.care_instructions
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean),
  ].filter((line): line is string => Boolean(line));

  useEffect(() => {
    trackEvent("view_item", {
      item_id: product.slug,
      item_name: product.name,
      price,
    });
  }, [product.slug, product.name, price]);

  function scrollTo(index: number) {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: index * track.clientWidth, behavior: "smooth" });
    setSlide(index);
  }

  function selectColour(nextSlug: string, nextProductId: number) {
    if (nextProductId === product.id) return;
    router.replace(productPath(nextSlug), { scroll: false });
  }

  function handleAdd() {
    setError("");
    if (!size) {
      setError("Please select a size first.");
      return;
    }
    addToCart({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      priceUsd: price,
      size,
      image: product.images[0]?.url ?? "",
      colourId,
      colourName,
      madeToOrder: product.made_to_order,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2000);
  }

  const whatsappOrderHref = `${SITE.whatsapp}?text=${encodeURIComponent(
    `Hi Bloomingdew, I'd like to order ${product.name}${size ? ` in size ${size}` : ""}.`,
  )}`;
  const current = gallery[slide];

  return (
    <div className="container-bd pb-[var(--section-y)] pt-[clamp(1.25rem,4vw,3rem)]">
      <nav aria-label="Breadcrumb" className="mb-[clamp(1rem,3vw,2.5rem)]">
        <ol className="flex flex-wrap items-center text-[0.75rem]">
          <li>
            <Link href="/" className="tap text-[var(--muted)]">
              Home
            </Link>
          </li>
          <li aria-hidden="true" className="mx-2 text-[0.7rem] text-[var(--accent)]">
            ›
          </li>
          <li>
            <Link href="/shop" className="tap text-[var(--muted)]">
              Shop
            </Link>
          </li>
          <li aria-hidden="true" className="mx-2 text-[0.7rem] text-[var(--accent)]">
            ›
          </li>
          <li aria-current="page">{product.name}</li>
        </ol>
      </nav>

      <div className="product-layout">
        <div className="min-w-0">
          <div className="gallery-frame">
            <div
              ref={trackRef}
              className="gallery-track"
              onScroll={() => {
                const track = trackRef.current;
                if (!track || track.clientWidth === 0) return;
                setSlide(Math.round(track.scrollLeft / track.clientWidth));
              }}
            >
              {gallery.map((item, index) => (
                <div key={`${item.kind}-${index}`} className="gallery-slide">
                  {item.kind === "video" ? (
                    <video
                      className="gallery-video"
                      src={item.url}
                      poster={item.poster}
                      muted
                      loop
                      playsInline
                      autoPlay
                      controls
                      preload="metadata"
                      aria-label={item.alt}
                    />
                  ) : item.kind === "video-placeholder" ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-end bg-[var(--secondary)] p-6 text-center">
                      {item.poster ? (
                        <Image src={item.poster} alt="" fill sizes="(max-width: 699px) 100vw, 50vw" className="object-cover opacity-40" />
                      ) : null}
                      <div className="relative z-[1] bg-[var(--bg)]/90 px-4 py-3">
                        <p className="text-[0.72rem] uppercase tracking-[0.16em] text-[var(--accent)]">Video slot</p>
                        <p className="mt-1 text-[0.82rem] text-[#5C5450]">
                          Movement clip still to be filmed for this colour.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <button type="button" className="absolute inset-0" onClick={() => setZoomOpen(true)} aria-label={`Zoom ${item.alt}`}>
                      <Image
                        src={item.url}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 699px) 100vw, 50vw"
                        className="object-contain"
                        priority={index === 0}
                      />
                    </button>
                  )}
                </div>
              ))}
            </div>
            {gallery.length > 1 ? (
              <span className="absolute bottom-3 right-3 bg-[var(--bg)] px-2 py-0.5 text-[0.7rem] tracking-[0.08em]">
                {slide + 1} / {gallery.length}
              </span>
            ) : null}
          </div>
          {gallery.length > 1 ? (
            <div className="gallery-thumbs">
              {gallery.map((item, index) => (
                <button
                  key={`${item.kind}-thumb-${index}`}
                  type="button"
                  className="gallery-thumb"
                  aria-label={item.kind === "image" ? `Show photo ${index + 1} of ${gallery.length}` : "Show video"}
                  aria-current={slide === index}
                  style={{ borderColor: slide === index ? "#2C2C2C" : "transparent" }}
                  onClick={() => scrollTo(index)}
                >
                  {item.kind === "video" ? (
                    <video src={item.url} poster={item.poster} muted playsInline preload="metadata" className="h-full w-full object-cover" />
                  ) : item.kind === "video-placeholder" ? (
                    <span className="flex h-full items-center justify-center text-[0.6rem] uppercase tracking-[0.12em] text-[var(--muted)]">Video</span>
                  ) : (
                    <Image src={item.url} alt="" fill sizes="72px" className="object-cover" />
                  )}
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div className="product-info">
          <p className="mb-3 text-[0.72rem] uppercase tracking-[0.2em] text-[var(--accent)]">{product.category}</p>
          <h1 className="mb-4 text-[clamp(1.6rem,3vw,2.2rem)]">{product.name}</h1>
          <p className="mb-6 text-[1.1rem]">{formatPrice(price)}</p>
          {product.description ? (
            <p className="mb-6 whitespace-pre-line text-[0.92rem] leading-[1.8] text-[#5C5450]">{product.description}</p>
          ) : null}

          <div className="mb-6">
            <PlaceholderNote>
              Model fit: {MODEL_FIT.height} · wears {MODEL_FIT.sizeWorn}. {MODEL_FIT.notes}
            </PlaceholderNote>
          </div>

          {colours.length > 0 ? (
            <div className="mb-7">
              <div className="mb-3 flex items-baseline justify-between">
                <span className="text-[0.75rem] uppercase tracking-[0.12em]">Colour</span>
                <span className="text-[0.8rem] text-[#5C5450]">{colourName}</span>
              </div>
              <div className="flex flex-wrap gap-1" role="radiogroup" aria-label="Colour">
                {colours.map((colour) => {
                  const selected = colour.productId === product.id;
                  return (
                    <button
                      key={colour.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      aria-label={colour.name}
                      className="flex h-11 w-11 items-center justify-center"
                      onClick={() => selectColour(colour.slug, colour.productId)}
                    >
                      <span
                        className="h-[30px] w-[30px] rounded-full"
                        style={{
                          backgroundColor: colour.hex_code,
                          outline: selected ? "2px solid #2C2C2C" : "1px solid #E8DDD3",
                          outlineOffset: 3,
                        }}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}

          <div className="mb-6">
            <div className="mb-1 flex items-center justify-between">
              <span className="text-[0.75rem] uppercase tracking-[0.12em]">Size</span>
              <button
                type="button"
                className="tap text-[0.75rem] text-[var(--muted)] underline underline-offset-[3px]"
                onClick={() => setGuideOpen(true)}
              >
                Size Guide
              </button>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {product.sizes.map((option) => {
                const selected = size === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => {
                      setSize(option);
                      setError("");
                    }}
                    className="min-h-[52px] border text-[0.9rem]"
                    style={{
                      borderColor: selected ? "#2C2C2C" : "#E8DDD3",
                      background: selected ? "#2C2C2C" : "#FFFFFF",
                      color: selected ? "#FAF7F4" : "#2C2C2C",
                    }}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border border-[var(--secondary)] bg-[var(--bg)] px-4 py-3">
            <span className="text-[0.85rem] text-[#5C5450]">
              Made to order in {product.lead_time}. Need another size? We can make this piece for you.
            </span>
            <Link
              href={`/custom?tab=made-to-order&product=${product.slug}`}
              className="inline-flex min-h-11 items-center bg-[var(--accent)] px-5 text-[0.7rem] uppercase tracking-[0.16em]"
            >
              Made to order
            </Link>
          </div>

          {error ? (
            <p role="alert" className="mb-3 text-[0.85rem] text-[#C0392B]">
              {error}
            </p>
          ) : null}

          <button
            type="button"
            onClick={handleAdd}
            className="mb-3 min-h-[54px] w-full text-[0.8rem] uppercase tracking-[0.18em] text-[#FAF7F4]"
            style={{ background: added ? "#C9A882" : "#2C2C2C" }}
          >
            {added ? "Added to Bag ✓" : "Add to Bag"}
          </button>
          <button
            type="button"
            onClick={() =>
              toggleWishlist({
                productId: product.id,
                slug: product.slug,
                name: product.name,
                priceUsd: price,
                category: product.category,
                image: product.images[0]?.url ?? "",
              })
            }
            className="mb-3 min-h-[54px] w-full border text-[0.8rem] uppercase tracking-[0.18em]"
            style={{
              borderColor: saved ? "#C9A882" : "#E8DDD3",
              color: saved ? "#C9A882" : "#2C2C2C",
            }}
          >
            {saved ? "Saved to Wishlist ♥" : "Save to Wishlist"}
          </button>
          <a
            href={whatsappOrderHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("whatsapp_click", { item_id: product.slug, item_name: product.name })}
            className="mb-8 flex min-h-[54px] w-full items-center justify-center border border-[var(--secondary)] text-[0.8rem] uppercase tracking-[0.18em]"
          >
            Order on WhatsApp
          </a>

          <div className="mb-8 grid gap-3 text-[0.85rem] leading-[1.7] text-[#5C5450]">
            <p>
              <strong className="font-medium text-[var(--text)]">Shipping.</strong> Nigeria with GIG, worldwide with DHL. The price is calculated at checkout from your country and state.
            </p>
            <p>
              <strong className="font-medium text-[var(--text)]">Returns.</strong> All purchases are final sale. If a piece arrives incorrect, damaged, or with a confirmed defect, contact us within 48 hours.{" "}
              <Link href="/refund-policy" className="border-b border-[var(--accent)]">
                Full policy
              </Link>
              .
            </p>
            {!SIZE_EXCHANGE.decided ? (
              <p className="text-[0.8rem] text-[var(--muted)]">{SIZE_EXCHANGE.note}</p>
            ) : null}
          </div>

          <div className="border-t border-[var(--secondary)]">
            <div className="flex" role="tablist" aria-label="Product information">
              {(["details", "care", "shipping"] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={tab === item}
                  onClick={() => setTab(item)}
                  className="min-h-[52px] flex-1 text-[0.72rem] uppercase tracking-[0.14em]"
                  style={{
                    color: tab === item ? "#2C2C2C" : "#9A8F87",
                    borderBottom: `2px solid ${tab === item ? "#2C2C2C" : "transparent"}`,
                  }}
                >
                  {item === "details" ? "Details" : item === "care" ? "Care" : "Shipping"}
                </button>
              ))}
            </div>
            <div className="py-6">
              {tab === "shipping" ? (
                <div className="flex flex-col gap-3 text-[0.88rem] leading-[1.7] text-[#5C5450]">
                  {shippingSummaryLines().map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                  <PlaceholderNote>{SHIPPING_PLACEHOLDER_NOTICE}</PlaceholderNote>
                </div>
              ) : (tab === "details" ? details : care).length > 0 ? (
                <ul className="flex flex-col gap-2.5">
                  {(tab === "details" ? details : care).map((line) => (
                    <li key={line} className="flex items-baseline gap-3 text-[0.88rem] text-[#5C5450]">
                      <span className="text-[0.5rem] text-[var(--accent)]">●</span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-[0.88rem] text-[#5C5450]">
                  Fabric and care notes for this piece are not listed yet.{" "}
                  <Link href="/contact" className="border-b border-[var(--accent)]">
                    Ask us
                  </Link>
                  .
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <ProductReviews productSlug={product.slug} />

      {guideOpen ? (
        <div className="fixed inset-0 z-[300] flex items-center justify-center bg-black/50 p-4" onClick={() => setGuideOpen(false)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="size-guide-title"
            className="relative max-h-[90dvh] w-full max-w-[520px] overflow-y-auto bg-[var(--bg)] p-[clamp(1.5rem,5vw,2.5rem)]"
            onClick={(event) => event.stopPropagation()}
          >
            <button type="button" className="icon-btn absolute right-2 top-2 text-[var(--muted)]" aria-label="Close size guide" onClick={() => setGuideOpen(false)}>
              ✕
            </button>
            <p className="mb-2 text-[0.7rem] uppercase tracking-[0.2em] text-[var(--accent)]">Bloomingdew</p>
            <h2 id="size-guide-title" className="mb-2 text-[1.3rem]">
              Size Guide
            </h2>
            <p className="mb-6 text-[0.8rem] text-[var(--muted)]">All measurements are in inches. The chart uses Bust, Waist, and Hip.</p>
            <SizeGuideTable />
          </div>
        </div>
      ) : null}

      {zoomOpen && current?.kind === "image" ? (
        <div className="fixed inset-0 z-[320] flex items-center justify-center bg-black/80 p-4" onClick={() => setZoomOpen(false)}>
          <div className="relative h-[90dvh] w-full max-w-[900px]" onClick={(event) => event.stopPropagation()}>
            <Image src={current.url} alt={current.alt} fill className="object-contain" sizes="100vw" />
            <button type="button" className="absolute right-2 top-2 bg-[var(--bg)] px-3 py-2 text-[0.75rem] uppercase tracking-[0.12em]" onClick={() => setZoomOpen(false)}>
              Close
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
