export type ProductImage = {
  url: string;
  alt_text: string;
  position: number;
  colour_id: string | null;
};

export type ProductColour = {
  id: string;
  name: string;
  hex_code: string;
  is_available: boolean;
  display_order: number;
};

export type Product = {
  id: number;
  name: string;
  slug: string;
  description: string;
  price: number;
  discount: number;
  category: string;
  category_slug: string;
  available: boolean;
  made_to_order: boolean;
  lead_time: string;
  fabric: string;
  care_instructions: string;
  sizes: string[];
  has_colours: boolean;
  colours: ProductColour[];
  images: ProductImage[];
  video_url: string | null;
  featured: boolean;
  featured_position: number | null;
  created_at: string;
};

export type CartItem = {
  key: string;
  productId: number;
  slug: string;
  name: string;
  priceUsd: number;
  size: string;
  quantity: number;
  image: string;
  colourId: string | null;
  colourName: string | null;
  madeToOrder: boolean;
};

export type WishlistItem = {
  productId: number;
  slug: string;
  name: string;
  priceUsd: number;
  category: string;
  image: string;
};

export const CURRENCIES = [
  "USD",
  "GBP",
  "EUR",
  "NGN",
  "GHS",
  "KES",
  "ZAR",
  "CAD",
  "AUD",
] as const;

export type CurrencyCode = (typeof CURRENCIES)[number];

export type CurrencyRates = Record<CurrencyCode, number>;
