/**
 * CUSTOMER REVIEWS — EMPTY ON PURPOSE
 *
 * Do not invent reviews. Add real notes and customer photos from past
 * WhatsApp and Instagram buyers here, keyed by product slug or "all".
 */

export type Review = {
  id: string;
  productSlug: string | "all";
  author: string;
  location?: string;
  rating: 1 | 2 | 3 | 4 | 5;
  body: string;
  photoSrc?: string;
  date: string;
};

export const REVIEWS: Review[] = [];
