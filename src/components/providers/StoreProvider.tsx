"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { trackEvent } from "@/lib/analytics";
import { FALLBACK_RATES, formatMoney, isCurrencyCode, pickRates } from "@/lib/currency";
import type {
  CartItem,
  CurrencyCode,
  CurrencyRates,
  WishlistItem,
} from "@/types/product";

type StoreContextValue = {
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  rates: CurrencyRates;
  formatPrice: (amountUsd: number) => string;
  cart: CartItem[];
  addToCart: (item: Omit<CartItem, "key" | "quantity"> & { quantity?: number }) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  wishlist: WishlistItem[];
  toggleWishlist: (item: WishlistItem) => void;
  isWishlisted: (productId: number) => boolean;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
};

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_KEY = "bd_cart";
const WISHLIST_KEY = "bd_wishlist";
const CURRENCY_KEY = "bd_currency";

const EMPTY_CART: CartItem[] = [];
const EMPTY_WISHLIST: WishlistItem[] = [];

let cartState: CartItem[] = EMPTY_CART;
let wishlistState: WishlistItem[] = EMPTY_WISHLIST;
let currencyState: CurrencyCode = "USD";
let hydrated = false;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function hydrateFromStorage() {
  if (hydrated || typeof window === "undefined") return;
  hydrated = true;
  try {
    const storedCurrency = localStorage.getItem(CURRENCY_KEY);
    if (storedCurrency && isCurrencyCode(storedCurrency)) {
      currencyState = storedCurrency;
    }
    const storedCart = localStorage.getItem(CART_KEY);
    if (storedCart) cartState = JSON.parse(storedCart) as CartItem[];
    const storedWishlist = localStorage.getItem(WISHLIST_KEY);
    if (storedWishlist) wishlistState = JSON.parse(storedWishlist) as WishlistItem[];
  } catch {
    cartState = EMPTY_CART;
    wishlistState = EMPTY_WISHLIST;
  }
}

function getCartSnapshot() {
  hydrateFromStorage();
  return cartState;
}

function getWishlistSnapshot() {
  hydrateFromStorage();
  return wishlistState;
}

function getCurrencySnapshot() {
  hydrateFromStorage();
  return currencyState;
}

function cartKey(item: { productId: number; size: string; colourId: string | null }) {
  return `${item.productId}:${item.size}:${item.colourId ?? "none"}`;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const cart = useSyncExternalStore(subscribe, getCartSnapshot, () => EMPTY_CART);
  const wishlist = useSyncExternalStore(subscribe, getWishlistSnapshot, () => EMPTY_WISHLIST);
  const currency = useSyncExternalStore(subscribe, getCurrencySnapshot, () => "USD" as CurrencyCode);
  const [rates, setRates] = useState<CurrencyRates>(FALLBACK_RATES);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/rates")
      .then((res) => res.json())
      .then((data: { rates?: Record<string, number> }) => {
        if (!cancelled) setRates(pickRates(data.rates));
      })
      .catch(() => {
        if (!cancelled) setRates(FALLBACK_RATES);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const setCurrency = useCallback((code: CurrencyCode) => {
    currencyState = code;
    localStorage.setItem(CURRENCY_KEY, code);
    document.cookie = `bd_currency=${code}; path=/; max-age=31536000; samesite=lax`;
    emit();
  }, []);

  const formatPrice = useCallback(
    (amountUsd: number) => formatMoney(amountUsd, currency, rates),
    [currency, rates],
  );

  const addToCart = useCallback(
    (item: Omit<CartItem, "key" | "quantity"> & { quantity?: number }) => {
      const key = cartKey(item);
      const existing = cartState.find((entry) => entry.key === key);
      cartState = existing
        ? cartState.map((entry) =>
            entry.key === key
              ? { ...entry, quantity: entry.quantity + (item.quantity ?? 1) }
              : entry,
          )
        : [...cartState, { ...item, key, quantity: item.quantity ?? 1 }];
      localStorage.setItem(CART_KEY, JSON.stringify(cartState));
      emit();
      setCartOpen(true);
      trackEvent("add_to_cart", {
        item_id: item.slug || String(item.productId),
        item_name: item.name,
        size: item.size,
        quantity: item.quantity ?? 1,
        price: item.priceUsd,
      });
    },
    [],
  );

  const updateQuantity = useCallback((key: string, quantity: number) => {
    cartState = cartState
      .map((item) => (item.key === key ? { ...item, quantity } : item))
      .filter((item) => item.quantity > 0);
    localStorage.setItem(CART_KEY, JSON.stringify(cartState));
    emit();
  }, []);

  const removeFromCart = useCallback((key: string) => {
    const removed = cartState.find((item) => item.key === key);
    cartState = cartState.filter((item) => item.key !== key);
    localStorage.setItem(CART_KEY, JSON.stringify(cartState));
    emit();
    if (removed) {
      trackEvent("remove_from_cart", {
        item_id: removed.slug || String(removed.productId),
        item_name: removed.name,
      });
    }
  }, []);

  const clearCart = useCallback(() => {
    cartState = EMPTY_CART;
    localStorage.setItem(CART_KEY, JSON.stringify(cartState));
    emit();
  }, []);

  const toggleWishlist = useCallback((item: WishlistItem) => {
    wishlistState = wishlistState.some((entry) => entry.productId === item.productId)
      ? wishlistState.filter((entry) => entry.productId !== item.productId)
      : [...wishlistState, item];
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlistState));
    emit();
  }, []);

  const isWishlisted = useCallback(
    (productId: number) => wishlist.some((item) => item.productId === productId),
    [wishlist],
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );

  const value = useMemo(
    () => ({
      currency,
      setCurrency,
      rates,
      formatPrice,
      cart,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      cartCount,
      cartOpen,
      setCartOpen,
      wishlist,
      toggleWishlist,
      isWishlisted,
      searchOpen,
      setSearchOpen,
    }),
    [
      currency,
      setCurrency,
      rates,
      formatPrice,
      cart,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      cartCount,
      cartOpen,
      wishlist,
      toggleWishlist,
      isWishlisted,
      searchOpen,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
