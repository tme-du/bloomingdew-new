"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { PlaceholderNote } from "@/components/ui/PlaceholderNote";
import { useStore } from "@/components/providers/StoreProvider";
import { trackEvent } from "@/lib/analytics";
import { productPath } from "@/lib/product-path";
import { SHIPPING_PLACEHOLDER_NOTICE, quoteShipping } from "@/lib/shipping";

export default function CartPage() {
  const { cart, formatPrice, updateQuantity, removeFromCart } = useStore();
  const [country, setCountry] = useState("Nigeria");
  const subtotal = cart.reduce((sum, item) => sum + item.priceUsd * item.quantity, 0);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const quote = useMemo(
    () => quoteShipping({ country, state: country === "Nigeria" ? "Lagos" : "", itemCount: Math.max(itemCount, 1), subtotalUsd: subtotal }),
    [country, itemCount, subtotal],
  );

  useEffect(() => {
    trackEvent("view_cart", { value: subtotal, items: cart.length });
  }, [cart.length, subtotal]);

  return (
    <div className="container-bd py-[clamp(2rem,5vw,3rem)] pb-[var(--section-y)]">
      <h1 className="mb-8 text-[clamp(2rem,4vw,3rem)]">Your Bag</h1>
      {cart.length === 0 ? (
        <div className="py-16 text-center">
          <p className="mb-3 text-[1.2rem]" style={{ fontFamily: "var(--serif)" }}>
            Your bag is empty
          </p>
          <p className="mb-6 text-[var(--muted)]">Discover pieces made just for you.</p>
          <Link href="/shop" className="btn-dark">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
          <ul className="flex flex-col gap-6">
            {cart.map((item) => (
              <li key={item.key} className="flex gap-4 border-b border-[var(--secondary)] pb-6">
                <div className="relative h-32 w-24 shrink-0 overflow-hidden bg-[var(--secondary)]">
                  {item.image ? <Image src={item.image} alt="" fill className="object-cover" sizes="96px" /> : null}
                </div>
                <div className="min-w-0 flex-1">
                  <Link href={item.slug ? productPath(item.slug) : `/products/${item.productId}`} className="text-[1rem]">
                    {item.name}
                  </Link>
                  <p className="text-[0.8rem] text-[var(--muted)]">
                    Size {item.size}
                    {item.colourName ? ` · ${item.colourName}` : ""}
                  </p>
                  <p className="mt-2">{formatPrice(item.priceUsd)}</p>
                  <div className="mt-3 flex items-center gap-3">
                    <button type="button" className="tap px-2" onClick={() => updateQuantity(item.key, item.quantity - 1)}>
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button type="button" className="tap px-2" onClick={() => updateQuantity(item.key, item.quantity + 1)}>
                      +
                    </button>
                    <button type="button" className="ml-auto text-[0.8rem] text-[var(--muted)] underline" onClick={() => removeFromCart(item.key)}>
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <aside className="h-fit border border-[var(--secondary)] p-6">
            <h2 className="mb-4 text-[1.2rem]">Order Summary</h2>
            <label className="mb-4 block text-[0.8rem]">
              Estimate shipping for
              <select className="form-field mt-1" value={country} onChange={(event) => setCountry(event.target.value)}>
                <option>Nigeria</option>
                <option>United Kingdom</option>
                <option>United States</option>
                <option>Canada</option>
                <option>Ghana</option>
                <option>France</option>
              </select>
            </label>
            <div className="mb-2 flex justify-between">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="mb-2 flex justify-between">
              <span>Shipping</span>
              <span>{formatPrice(quote.amountUsd)}</span>
            </div>
            <p className="mb-4 text-[0.75rem] text-[var(--muted)]">
              {quote.label} · {quote.transitDays}
              {country === "Nigeria" ? " · Lagos estimate; checkout uses your state." : ""}
            </p>
            <PlaceholderNote>{SHIPPING_PLACEHOLDER_NOTICE}</PlaceholderNote>
            <Link href="/checkout" className="btn-dark mt-6 w-full">
              Checkout
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
