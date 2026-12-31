"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { NAV_LINKS } from "@/data/site";
import { CURRENCIES } from "@/types/product";
import { CURRENCY_META } from "@/lib/currency";
import { useStore } from "@/components/providers/StoreProvider";
import { BagDrawer } from "@/components/layout/BagDrawer";
import { SearchOverlay } from "@/components/layout/SearchOverlay";

export function Header() {
  const { currency, setCurrency, cartCount, setCartOpen, setSearchOpen } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SearchOverlay />
      <header
        className="sticky top-0 z-[100] border-b border-[var(--secondary)] bg-[var(--bg)]"
        style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
      >
        <div className="nav-bar">
          <div className="flex min-w-0 flex-1 items-center gap-1">
            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                <path d="M3 7h18M3 12h18M3 17h18" />
              </svg>
            </button>
            <Link href="/" aria-label="Bloomingdew home" className="flex min-h-11 items-center">
              <Image src="/logo.png" alt="" width={48} height={36} className="h-9 w-12 object-contain" />
            </Link>
          </div>
          <Link
            href="/"
            className="nav-wordmark absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-[1.6rem] tracking-[0.08em]"
            style={{ fontFamily: "var(--serif)", fontWeight: 500 }}
            tabIndex={-1}
            aria-hidden="true"
          >
            Bloomingdew
          </Link>
          <div className="flex flex-1 items-center justify-end gap-0.5">
            <div className="nav-desktop-only mr-2">
              <label className="sr-only" htmlFor="currency-select">
                Currency
              </label>
              <select
                id="currency-select"
                aria-label="Currency"
                className="currency-select min-h-8 border border-[var(--secondary)] bg-transparent px-2 pr-6 text-[0.72rem] tracking-[0.08em]"
                value={currency}
                onChange={(event) => setCurrency(event.target.value as typeof currency)}
              >
                {CURRENCIES.map((code) => (
                  <option key={code} value={code}>
                    {CURRENCY_META[code].label}
                  </option>
                ))}
              </select>
            </div>
            <button type="button" aria-label="Search" className="icon-btn" onClick={() => setSearchOpen(true)}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>
            <div className="nav-desktop-only">
              <Link href="/account/login" aria-label="Sign in or create an account" className="icon-btn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </Link>
            </div>
            <Link href="/wishlist" aria-label="Wishlist" className="icon-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </Link>
            <button type="button" aria-label="Bag" className="icon-btn" onClick={() => setCartOpen(true)}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              {cartCount > 0 ? (
                <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--accent)] px-1 text-[0.62rem] text-[var(--ink)]">
                  {cartCount}
                </span>
              ) : null}
            </button>
          </div>
        </div>
        <nav className="desktop-nav border-t border-[var(--secondary)] px-[var(--gutter)]" aria-label="Main">
          <ul className="mx-auto flex h-11 max-w-[1280px] list-none items-center justify-center gap-[clamp(1.5rem,3vw,3rem)]">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="tap text-[0.78rem] uppercase tracking-[0.14em]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        {menuOpen ? (
          <div className="border-t border-[var(--secondary)] px-[var(--gutter)] py-3 md:hidden">
            <div className="mb-3">
              <label className="sr-only" htmlFor="currency-select-mobile">
                Currency
              </label>
              <select
                id="currency-select-mobile"
                aria-label="Currency"
                className="min-h-11 w-full border border-[var(--secondary)] bg-transparent px-3 text-[0.8rem]"
                value={currency}
                onChange={(event) => setCurrency(event.target.value as typeof currency)}
              >
                {CURRENCIES.map((code) => (
                  <option key={code} value={code}>
                    {CURRENCY_META[code].label}
                  </option>
                ))}
              </select>
            </div>
            <ul className="flex flex-col">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="tap text-[0.85rem] uppercase tracking-[0.14em]"
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/account/login" className="tap text-[0.85rem] uppercase tracking-[0.14em]" onClick={() => setMenuOpen(false)}>
                  Account
                </Link>
              </li>
            </ul>
          </div>
        ) : null}
      </header>
      <BagDrawer />
    </>
  );
}
