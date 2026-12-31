export const SITE = {
  name: "Bloomingdew",
  tagline: "Handcrafted Clothing, Made in Lagos",
  description:
    "Handcrafted Zaria Bubu and Sade Bubu pieces made in Lagos and shipped worldwide. Available in every studio colour, with made-to-order sizing.",
  email: "info@bloomingdew.com",
  instagram: "https://www.instagram.com/bloomingdeww/",
  instagramHandle: "@bloomingdeww",
  // Refund policy number. Founder still needs to confirm this is the only WhatsApp line.
  whatsapp: "https://wa.me/2349062013707",
  whatsappDisplay: "+234 906 201 3707",
  whatsappAltUnconfirmed: "+234 812 298 4300",
  url: "https://www.bloomingdew.com",
} as const;

export const NAV_LINKS = [
  { href: "/shop", label: "Shop" },
  { href: "/shop?category=new-in", label: "New In" },
  { href: "/shop?category=zaria-bubu", label: "Zaria Bubu" },
  { href: "/shop?category=sade-bubu", label: "Sade Bubu" },
  { href: "/custom", label: "Made for You" },
  { href: "/order-guide", label: "Order Guide" },
  { href: "/faq", label: "FAQ" },
  { href: "/about", label: "About" },
] as const;

export const HERO_IMAGE = "/images/zaria/zaria-bubu-gold-01-long-hair.jpg";

export const ABOUT_IMAGE = "/images/sade/sade-bubu-emerald-01-long-hair.jpg";

export const ZARIA_COLLECTION_IMAGE = "/images/zaria/zaria-bubu-red-03-long-hair.jpg";
export const SADE_COLLECTION_IMAGE = "/images/sade/sade-bubu-emerald-espresso-duo-01-long-hair.jpg";

export const ZARIA_COLLECTION_IDS = [101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115];
export const SADE_COLLECTION_IDS = [201, 202, 203, 204, 205];

/**
 * Size chart uses Bust (the live Order Guide had the typo "BURST").
 * Sizes 12–18 keep the published inch measurements.
 * Sizes 8, 10, and 20 are listed so the chart covers 8–20, but their
 * measurements are placeholders until the founder supplies them.
 */
export const SIZE_GUIDE = [
  { size: "8", bust: null, waist: null, hip: null, confirmed: false },
  { size: "10", bust: null, waist: null, hip: null, confirmed: false },
  { size: "12", bust: 40, waist: 32, hip: 42, confirmed: true },
  { size: "14", bust: 42, waist: 34, hip: 44, confirmed: true },
  { size: "16", bust: 44, waist: 36, hip: 46, confirmed: true },
  { size: "18", bust: 46, waist: 38, hip: 48, confirmed: true },
  { size: "20", bust: null, waist: null, hip: null, confirmed: false },
] as const;

export const SIZE_GUIDE_NOTE =
  "Measurements for sizes 8, 10, and 20 are still to be confirmed. Until then, those sizes are available through Made for You.";
