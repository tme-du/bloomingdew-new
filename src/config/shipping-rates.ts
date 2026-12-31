/**
 * PLACEHOLDER SHIPPING RATES — FOUNDER MUST CONFIRM BEFORE LAUNCH
 *
 * These figures are not a live DHL or GIG rate card. They exist so checkout
 * can show a shipping price and delivery window instead of
 * "Arranged after checkout".
 *
 * Replace every amount, weight, and day range after:
 * 1. The DHL Nigeria business account and rate card are confirmed.
 * 2. The GIG arrangement for Nigeria is confirmed.
 * 3. A free-shipping threshold is decided (or left disabled).
 *
 * Amounts are stored in USD because the catalog is priced in USD.
 * Checkout converts them into the shopper's selected currency.
 *
 * Inbox note (not used as a live rate): DHL once quoted about NGN 69,778
 * for a 0.5 kg export to the UK, plus fuel surcharge. That quote is
 * unconfirmed and is not copied into this file.
 */

export const SHIPPING_RATES_CONFIRMED = false;

export const SHIPPING_PLACEHOLDER_NOTICE =
  "Placeholder shipping rates. The founder still needs to confirm the DHL international rate card and the GIG Nigeria rates before these amounts are treated as final.";

/** Placeholder packed weight for one bubu, including packaging. Confirm with the studio. */
export const PLACEHOLDER_ITEM_WEIGHT_KG = 0.6;

/** Extra placeholder charge for each additional 0.5 kg above the first band. */
export const PLACEHOLDER_EXTRA_HALF_KG_USD = {
  nigeria: 2,
  international: 8,
} as const;

export const FREE_SHIPPING = {
  enabled: false,
  /** Set a USD threshold only after the founder decides to offer free shipping. */
  thresholdUsd: null as number | null,
};

export type GigZoneId = "lagos" | "abuja" | "nigeria-other";

export type DhlZoneId =
  | "west-africa"
  | "uk-europe"
  | "north-america"
  | "rest-of-world";

export const GIG_ZONES: Record<
  GigZoneId,
  {
    label: string;
    carrier: "GIG";
    amountUsd: number;
    dispatchDays: string;
    transitDays: string;
  }
> = {
  lagos: {
    label: "Lagos · GIG",
    carrier: "GIG",
    amountUsd: 8,
    dispatchDays: "Made-to-order lead time, then dispatch",
    transitDays: "2–4 business days after dispatch",
  },
  abuja: {
    label: "Abuja · GIG",
    carrier: "GIG",
    amountUsd: 10,
    dispatchDays: "Made-to-order lead time, then dispatch",
    transitDays: "2–4 business days after dispatch",
  },
  "nigeria-other": {
    label: "Other Nigerian states · GIG",
    carrier: "GIG",
    amountUsd: 12,
    dispatchDays: "Made-to-order lead time, then dispatch",
    transitDays: "3–6 business days after dispatch",
  },
};

export const DHL_ZONES: Record<
  DhlZoneId,
  {
    label: string;
    carrier: "DHL";
    amountUsd: number;
    transitDays: string;
  }
> = {
  "west-africa": {
    label: "West Africa · DHL",
    carrier: "DHL",
    amountUsd: 35,
    transitDays: "Delivery window to be confirmed with DHL",
  },
  "uk-europe": {
    label: "UK & Europe · DHL",
    carrier: "DHL",
    amountUsd: 45,
    transitDays: "Delivery window to be confirmed with DHL",
  },
  "north-america": {
    label: "US & Canada · DHL",
    carrier: "DHL",
    amountUsd: 55,
    transitDays: "Delivery window to be confirmed with DHL",
  },
  "rest-of-world": {
    label: "Rest of world · DHL",
    carrier: "DHL",
    amountUsd: 65,
    transitDays: "Delivery window to be confirmed with DHL",
  },
};

export const WEST_AFRICA_COUNTRIES = [
  "Benin",
  "Burkina Faso",
  "Cabo Verde",
  "Côte d'Ivoire",
  "Gambia",
  "Ghana",
  "Guinea",
  "Guinea-Bissau",
  "Liberia",
  "Mali",
  "Niger",
  "Senegal",
  "Sierra Leone",
  "Togo",
] as const;

export const UK_EUROPE_COUNTRIES = [
  "United Kingdom",
  "Ireland",
  "France",
  "Germany",
  "Italy",
  "Spain",
  "Portugal",
  "Netherlands",
  "Belgium",
  "Switzerland",
  "Austria",
  "Sweden",
  "Norway",
  "Denmark",
  "Finland",
  "Poland",
  "Greece",
  "Czechia",
  "Hungary",
  "Romania",
  "Bulgaria",
  "Croatia",
  "Slovakia",
  "Slovenia",
  "Luxembourg",
  "Iceland",
  "Malta",
  "Cyprus",
  "Estonia",
  "Latvia",
  "Lithuania",
] as const;

export const NORTH_AMERICA_COUNTRIES = ["United States", "Canada"] as const;

/** Lagos and Abuja keep the delivery windows already published on the live Order Guide. */
export const ABUJA_STATE_NAMES = ["FCT Abuja", "Abuja", "Federal Capital Territory"];
export const LAGOS_STATE_NAMES = ["Lagos"];
