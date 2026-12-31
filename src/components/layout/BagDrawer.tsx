"use client";

import Image from "next/image";
import Link from "next/link";
import { useStore } from "@/components/providers/StoreProvider";

export function BagDrawer() {
  const {
    cart,
    cartOpen,
    setCartOpen,
    formatPrice,
    updateQuantity,
    removeFromCart,
  } = useStore();
  const subtotal = cart.reduce((sum, item) => sum + item.priceUsd * item.quantity, 0);

  return (
    <>
      <div
        className="drawer-backdrop"
        data-open={cartOpen}
        aria-hidden="true"
        onClick={() => setCartOpen(false)}
      />
      <div
        className="drawer-panel"
        data-open={cartOpen}
        role="dialog"
        aria-modal="true"
        aria-labelledby="bag-title"
        inert={!cartOpen ? true : undefined}
      >
        <div className="flex items-center justify-between border-b border-[var(--secondary)] px-[var(--gutter)] py-3">
          <h2 id="bag-title" className="text-[1.2rem]">
            Your Bag
          </h2>
          <button type="button" aria-label="Close bag" className="icon-btn" onClick={() => setCartOpen(false)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-[var(--gutter)] py-6">
          {cart.length === 0 ? (
            <div className="pt-16 text-center">
              <p className="mb-3 text-[1.1rem]" style={{ fontFamily: "var(--serif)" }}>
                Your bag is empty
              </p>
              <p className="mb-6 text-[0.85rem] text-[var(--muted)]">
                Discover pieces made just for you.
              </p>
              <button
                type="button"
                className="tap text-[0.75rem] uppercase tracking-[0.15em] underline underline-offset-[5px]"
                onClick={() => setCartOpen(false)}
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <ul className="flex flex-col gap-5">
              {cart.map((item) => (
                <li key={item.key} className="flex gap-3">
                  <div className="relative h-24 w-[72px] shrink-0 overflow-hidden bg-[var(--secondary)]">
                    {item.image ? (
                      <Image src={item.image} alt="" fill className="object-cover" sizes="72px" />
                    ) : null}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[0.9rem]">{item.name}</p>
                    <p className="text-[0.75rem] text-[var(--muted)]">
                      Size {item.size}
                      {item.colourName ? ` · ${item.colourName}` : ""}
                    </p>
                    <p className="mt-1 text-[0.85rem]">{formatPrice(item.priceUsd)}</p>
                    <div className="mt-2 flex items-center gap-3">
                      <button type="button" className="tap px-2" onClick={() => updateQuantity(item.key, item.quantity - 1)} aria-label="Decrease quantity">
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button type="button" className="tap px-2" onClick={() => updateQuantity(item.key, item.quantity + 1)} aria-label="Increase quantity">
                        +
                      </button>
                      <button type="button" className="ml-auto text-[0.75rem] text-[var(--muted)] underline" onClick={() => removeFromCart(item.key)}>
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        {cart.length > 0 ? (
          <div className="border-t border-[var(--secondary)] px-[var(--gutter)] py-5">
            <div className="mb-4 flex justify-between text-[0.9rem]">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <Link href="/checkout" className="btn-dark mb-3 w-full" onClick={() => setCartOpen(false)}>
              Checkout
            </Link>
            <Link href="/cart" className="tap w-full justify-center text-[0.75rem] uppercase tracking-[0.15em] underline underline-offset-[5px]" onClick={() => setCartOpen(false)}>
              View bag
            </Link>
          </div>
        ) : null}
      </div>
    </>
  );
}
